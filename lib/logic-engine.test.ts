import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeFormula,
  analyzeRelation,
  areFormulasEquivalent,
  evaluateFormula,
  getGradeFromPoints,
  parseInfixFormula,
  parsePolishFormula,
  scoreExamQuestion,
  toPolishNotation,
} from './logic-engine';
import { EXAM_SETS, EXAM_SETS_2022, EXAM_SETS_2026, ALL_EXAM_SETS } from '../data/exams';
import {
  buildCookieHeader,
  deserializeTaskIds,
  parseCookieString,
  serializeTaskIds,
} from './cookies';
import {
  formatAllExamSetsAnswersTxt,
  formatExamSetAnswersTxt,
} from './answer-key';
import { getExamHint, splitReportSentences } from './exam-hints';
import fs from 'node:fs';
import path from 'node:path';

test('Propositional logic engine verifies Zestaw A tasks 1–6 mathematically', () => {
  // A.1: (r ∨ p ∨ q → ¬p) → ¬p ∧ (q ∨ r)
  const a1 = analyzeFormula('(r | p | q -> !p) -> (!p & (q | r))');
  assert.equal(a1.classification, 'spelnialna_nie_tautologia');

  // A.2: C and D are satisfiable and not tautologies; A is contradiction, B is tautology
  assert.equal(analyzeFormula('(p -> !q) <-> (p & q)').classification, 'sprzeczna');
  assert.equal(analyzeFormula('(!p | q) <-> !(p & !q)').classification, 'tautologia');
  assert.equal(analyzeFormula('(p | q -> p) & (p -> q)').classification, 'spelnialna_nie_tautologia');
  assert.equal(analyzeFormula('(!p -> q) <-> (p & !q)').classification, 'spelnialna_nie_tautologia');

  // A.3: (p ∧ q → r) → (p → r) ∧ (q → r) evaluates to 0 ONLY for B (1,0,0) among A–D
  const a3Ast = parseInfixFormula('(p & q -> r) -> ((p -> r) & (q -> r))');
  assert.equal(evaluateFormula(a3Ast, { p: 0, q: 0, r: 1 }), 1);
  assert.equal(evaluateFormula(a3Ast, { p: 1, q: 0, r: 0 }), 0);
  assert.equal(evaluateFormula(a3Ast, { p: 1, q: 1, r: 0 }), 1);
  assert.equal(evaluateFormula(a3Ast, { p: 0, q: 1, r: 1 }), 1);

  // A.4: Polish notation of (p ∨ ¬q) ↔ ¬(¬p ∧ q)
  const a4 = analyzeFormula('(p | !q) <-> !(!p & q)');
  assert.equal(a4.polish, '↔∨p¬q¬∧¬pq');

  // A.5: Polish -> Infix equivalence
  const a5FromPn = parsePolishFormula('→ ∨ → ¬p q ↔ q r ∧ p q');
  assert.equal(toPolishNotation(a5FromPn), '→∨→¬pq↔qr∧pq');
  const a5C = parseInfixFormula('((!p -> q) | (q <-> r)) -> (p & q)');
  assert.equal(toPolishNotation(a5C), toPolishNotation(a5FromPn));

  // A.6: DNF equivalence of p → p ∧ q
  assert.equal(areFormulasEquivalent('p -> (p & q)', '(!p & !p) | (p & q)'), true);
  assert.equal(areFormulasEquivalent('p -> (p & q)', '(p & p) | (p & q)'), false);
  assert.equal(areFormulasEquivalent('p -> (p & q)', '(!p & !p) | (p & !q)'), false);
  assert.equal(areFormulasEquivalent('p -> (p & q)', '(p & q) | (!p & !q)'), false);
});

test('Propositional logic engine verifies Zestaw B tasks 1–6 mathematically', () => {
  // B.1: ((p → q) → r) ∨ (r → p) is a tautology
  const b1 = analyzeFormula('((p -> q) -> r) | (r -> p)');
  assert.equal(b1.classification, 'tautologia');

  // B.2: B and D are satisfiable & not tautology; A contradiction, C tautology
  assert.equal(analyzeFormula('(p <-> !p) & ((q & q) <-> !q)').classification, 'sprzeczna');
  assert.equal(analyzeFormula('(q -> p) & (!q | p)').classification, 'spelnialna_nie_tautologia');
  assert.equal(analyzeFormula('!(p & q) <-> (!q | !p)').classification, 'tautologia');
  assert.equal(analyzeFormula('(p -> q) -> !q').classification, 'spelnialna_nie_tautologia');

  // B.3: (q → p) ∧ (p → q) → (r → q) evaluates to 0 for B (0,0,1)
  const b3Ast = parseInfixFormula('((q -> p) & (p -> q)) -> (r -> q)');
  assert.equal(evaluateFormula(b3Ast, { p: 1, q: 0, r: 0 }), 1);
  assert.equal(evaluateFormula(b3Ast, { p: 0, q: 0, r: 1 }), 0);
  assert.equal(evaluateFormula(b3Ast, { p: 0, q: 1, r: 1 }), 1);
  assert.equal(evaluateFormula(b3Ast, { p: 1, q: 1, r: 0 }), 1);

  // B.4: ¬(p → ¬q) ↔ q ∧ (¬q → p)
  const b4 = analyzeFormula('!(p -> !q) <-> (q & (!q -> p))');
  assert.equal(b4.polish, '↔¬→p¬q∧q→¬qp');

  // B.5: → → ∧ p q r ∧ → p r → q r
  const b5FromPn = parsePolishFormula('→ → ∧ p q r ∧ → p r → q r');
  const b5C = parseInfixFormula('((p & q) -> r) -> ((p -> r) & (q -> r))');
  assert.equal(toPolishNotation(b5FromPn), toPolishNotation(b5C));

  // B.6: DNF of q → ¬(p ∨ q)
  assert.equal(areFormulasEquivalent('q -> !(p | q)', '(!q & !q) | (!p & !q)'), true);
  assert.equal(areFormulasEquivalent('q -> !(p | q)', '(q & q) | (!p & !q)'), false);
});

test('Set identities from A.11, B.11, and C.11 verified via propositional equivalence', () => {
  // A.11 A & D
  assert.equal(areFormulasEquivalent('a & !(b & !c)', '(a & !b) | (a & c)'), true);
  assert.equal(areFormulasEquivalent('c & !(a | b)', '(c & !a) & (c & !b)'), true);
  // B.11 A & D
  assert.equal(areFormulasEquivalent('(a & b) & !c', '(a & !c) & (b & !c)'), true);
  assert.equal(areFormulasEquivalent('a | (c & !b)', '(a | c) & !((b & c) & !a)'), true);
  // C.11 B & C
  assert.equal(areFormulasEquivalent('a & !(b | c)', '(a & !b) & !c'), true);
  assert.equal(areFormulasEquivalent('c & !(a & b)', '(c & !a) | (c & !b)'), true);
});

test('Relation analyzer verifies A.10 (x^2 < y), B.10 (x^2 >= y), and C.10 (x | y) on {1..10}', () => {
  const X = Array.from({ length: 10 }, (_, i) => String(i + 1));

  // A.10: x^2 < y
  const pairsA10: [string, string][] = [];
  for (let x = 1; x <= 10; x++) {
    for (let y = 1; y <= 10; y++) {
      if (x * x < y) pairsA10.push([String(x), String(y)]);
    }
  }
  const resA10 = analyzeRelation(X, pairsA10);
  const mapA10 = Object.fromEntries(resA10.properties.map((p) => [p.key, p.holds]));
  assert.equal(mapA10.przeciwzwrotna, true);
  assert.equal(mapA10.asymetryczna, true);
  assert.equal(mapA10.przechodnia, true);
  assert.equal(mapA10.spojna, false);
  assert.equal(mapA10.symetryczna, false);

  // B.10: x^2 >= y
  const pairsB10: [string, string][] = [];
  for (let x = 1; x <= 10; x++) {
    for (let y = 1; y <= 10; y++) {
      if (x * x >= y) pairsB10.push([String(x), String(y)]);
    }
  }
  const resB10 = analyzeRelation(X, pairsB10);
  const mapB10 = Object.fromEntries(resB10.properties.map((p) => [p.key, p.holds]));
  assert.equal(mapB10.zwrotna, true);
  assert.equal(mapB10.spojna, true);
  assert.equal(resB10.isEquivalence, false);
  assert.equal(resB10.isPartialOrder, false);

  // C.10: x divides y
  const pairsC10: [string, string][] = [];
  for (let x = 1; x <= 10; x++) {
    for (let y = 1; y <= 10; y++) {
      if (y % x === 0) pairsC10.push([String(x), String(y)]);
    }
  }
  const resC10 = analyzeRelation(X, pairsC10);
  const mapC10 = Object.fromEntries(resC10.properties.map((p) => [p.key, p.holds]));
  assert.equal(mapC10.antysymetryczna, true);
  assert.equal(resC10.isPartialOrder, true);
  assert.equal(resC10.isEquivalence, false);
  assert.equal(mapC10.spojna, false);
});

test('UŁ Kolokwium scoring engine follows +1 / -1 / 0 and grade thresholds', () => {
  assert.deepEqual(scoreExamQuestion(['A', 'D'], ['A', 'D']), {
    points: 2,
    correctSelected: 2,
    wrongSelected: 0,
    missedCorrect: 0,
  });
  assert.deepEqual(scoreExamQuestion(['A', 'B'], ['A', 'D']), {
    points: 0,
    correctSelected: 1,
    wrongSelected: 1,
    missedCorrect: 1,
  });
  assert.deepEqual(scoreExamQuestion([], ['B']), {
    points: 0,
    correctSelected: 0,
    wrongSelected: 0,
    missedCorrect: 1,
  });
  assert.equal(getGradeFromPoints(8).grade, '2');
  assert.equal(getGradeFromPoints(9).grade, '3');
  assert.equal(getGradeFromPoints(11).grade, '3+');
  assert.equal(getGradeFromPoints(13).grade, '4');
  assert.equal(getGradeFromPoints(15).grade, '4+');
  assert.equal(getGradeFromPoints(17).grade, '5');
});

test('Every exam question in EXAM_SETS_2026, EXAM_SETS (2025/26), and EXAM_SETS_2022 has valid answers, photos and complete metadata', () => {
  const total2026 = EXAM_SETS_2026.reduce((acc, s) => acc + s.questions.length, 0);
  const total2025 = EXAM_SETS.reduce((acc, s) => acc + s.questions.length, 0);
  const total2022 = EXAM_SETS_2022.reduce((acc, s) => acc + s.questions.length, 0);
  assert.equal(total2026, 12);
  assert.equal(total2025, 30);
  assert.equal(total2022, 60);
  assert.equal(ALL_EXAM_SETS.length, 9);

  const seenIds = new Set<string>();
  for (const set of ALL_EXAM_SETS) {
    for (const q of set.questions) {
      assert.ok(!seenIds.has(q.id), `Duplicate question ID: ${q.id}`);
      seenIds.add(q.id);
      assert.ok(
        q.correctLetters.length >= 1 && q.correctLetters.length <= 3,
        `Question ${q.id} should have 1 to 3 correct answers`
      );
      assert.equal(q.options.length, 4, `Question ${q.id} should have 4 options`);
      assert.ok(q.steps.length >= 1, `Question ${q.id} should have step-by-step walkthrough`);
      const photoDiskPath = path.join(process.cwd(), 'public', q.photoSrc);
      assert.ok(
        fs.existsSync(photoDiskPath),
        `Photo file missing for ${q.id}: ${photoDiskPath}`
      );
    }
  }
});

test('Propositional logic engine verifies key Kolokwium 2022 tasks across Arkusze 1–5', () => {
  // Arkusz 1 Q2: satisfiable not tautology
  assert.equal(
    analyzeFormula('(p -> q) & (q -> r) -> (p -> !r)').classification,
    'spelnialna_nie_tautologia'
  );
  // Arkusz 1 Q5 & Q6
  assert.equal(analyzeFormula('!(!(!p & !q) -> !r)').polish, '¬→¬∧¬p¬q¬r');
  assert.equal(
    toPolishNotation(parsePolishFormula('¬ → → r ∧ q ¬p ∨ → q ¬r p')),
    toPolishNotation(parseInfixFormula('!((r -> (q & !p)) -> ((q -> !r) | p))'))
  );
  // Arkusz 1 Q7 DPN
  assert.equal(areFormulasEquivalent('!(p -> (p & q))', '(p & !p) | (p & !q)'), true);

  // Arkusz 2 Q2: contradiction!
  assert.equal(
    analyzeFormula('((q -> r) | (p -> !r)) -> ((r -> p) & r & !p)').classification,
    'sprzeczna'
  );
  // Arkusz 2 Q7 DPN
  assert.equal(areFormulasEquivalent('p -> (!p | q)', '(!p & !p) | (q & q)'), true);

  // Arkusz 3 Q2, Q5, Q7
  assert.equal(
    analyzeFormula('((!p | r) & (!q | r) & (p | q)) -> !r').classification,
    'spelnialna_nie_tautologia'
  );
  assert.equal(analyzeFormula('!(p & !q) -> !(!p -> r)').polish, '→¬∧p¬q¬→¬pr');
  assert.equal(areFormulasEquivalent('(p & !q) -> !p', '!p | q'), true);

  // Arkusz 4 Q2: contradiction, Q6 polish
  assert.equal(
    analyzeFormula('((p | q) -> r) & !(q -> r)').classification,
    'sprzeczna'
  );
  assert.equal(
    toPolishNotation(parsePolishFormula('¬ → → ¬ ∨ p q q → p q')),
    toPolishNotation(parseInfixFormula('!((!(p | q) -> q) -> (p -> q))'))
  );

  // Arkusz 5 Q5, Q6, Q7
  assert.equal(analyzeFormula('!(p -> q) | (q -> !r)').polish, '∨¬→pq→q¬r');
  assert.equal(
    toPolishNotation(parsePolishFormula('→ → ∧ p ¬q ¬p ∧ q r')),
    toPolishNotation(parseInfixFormula('((p & !q) -> !p) -> (q & r)'))
  );
  assert.equal(areFormulasEquivalent('p -> (!p | !r)', '(!p & !p) | (!r & !r)'), true);
});

test('Cookie utilities parse, serialize, deserialize, and format cookie headers safely', () => {
  const serialized = serializeTaskIds(['t1', 'a-1', 'k22-1-1', 'a-1', 'bad;id', '  k22-5-12 ']);
  assert.equal(serialized, 't1,a-1,k22-1-1,k22-5-12');
  assert.deepEqual(deserializeTaskIds(serialized), ['t1', 'a-1', 'k22-1-1', 'k22-5-12']);

  const parsed = parseCookieString('mdl_theme=dark; mdl_done_tasks=t1%2Ck22-1-1; mdl_cookie_notice=1');
  assert.equal(parsed.mdl_theme, 'dark');
  assert.equal(parsed.mdl_done_tasks, 't1,k22-1-1');
  assert.equal(parsed.mdl_cookie_notice, '1');

  const header = buildCookieHeader('mdl_theme', 'dark', {
    maxAgeSeconds: 3600,
    path: '/',
    sameSite: 'Lax',
    secure: true,
  });
  assert.equal(header, 'mdl_theme=dark; Max-Age=3600; Path=/; SameSite=Lax; Secure');
});

test('Answer key TXT formatter outputs full answer texts without ABCD letters for Zestaw A, B, C', () => {
  const txtA = formatExamSetAnswersTxt(EXAM_SETS[0]);
  assert.ok(txtA.startsWith('Kolokwium 2025/26 — Zestaw A\n'));
  assert.ok(txtA.includes('\n1. jest spełnialna i nie jest tautologią\n'));
  assert.ok(txtA.includes('\n2.\n   - (p ∨ q → p) ∧ (p → q)\n   - (¬p → q) ↔ p ∧ ¬q\n'));
  assert.ok(txtA.includes("   - x' + x · y + y' = 1\n"));

  const txtC = formatExamSetAnswersTxt(EXAM_SETS[2]);
  assert.ok(txtC.startsWith('Kolokwium 2025/26 — Zestaw C\n'));
  assert.ok(txtC.includes('\n7. Świadek był zastraszony i Henry nie popełnił samobójstwa\n'));
  assert.ok(txtC.includes('   - Jest relacją porządku częściowego\n'));

  const allTxt = formatAllExamSetsAnswersTxt(EXAM_SETS);
  assert.ok(allTxt.includes('Kolokwium 2025/26 — Zestaw A'));
  assert.ok(allTxt.includes('Kolokwium 2025/26 — Zestaw B'));
  assert.ok(allTxt.includes('Kolokwium 2025/26 — Zestaw C'));
  assert.ok(allTxt.endsWith('\n'));
});

test('Every police-report task has valid reportBreakdown and all 102 exam questions have spoiler-free hints', () => {
  const quoteQuestions = ALL_EXAM_SETS.flatMap((s) => s.questions).filter((q) => !!q.reportQuote);
  assert.equal(quoteQuestions.length, 9);

  for (const q of quoteQuestions) {
    assert.ok(q.reportBreakdown, `Missing reportBreakdown for ${q.id}`);
    assert.deepEqual(
      q.reportBreakdown.legend.map((l) => l.symbol),
      ['H', 'S', 'T']
    );
    assert.equal(q.reportBreakdown.items.length, 4);
    assert.equal(
      q.reportBreakdown.items.map((i) => i.sentence).join(' '),
      q.reportQuote
    );
    assert.deepEqual(
      splitReportSentences(q.reportQuote!),
      q.reportBreakdown.items.map((i) => i.sentence)
    );
    for (const item of q.reportBreakdown.items) {
      assert.doesNotThrow(
        () => parseInfixFormula(item.formula),
        `Invalid formula in ${q.id}: ${item.formula}`
      );
    }
  }

  const allQuestions = ALL_EXAM_SETS.flatMap((s) => s.questions);
  assert.equal(allQuestions.length, 102);
  for (const q of allQuestions) {
    const hint = getExamHint(q);
    assert.ok(hint.text.trim().length > 20, `Empty hint for ${q.id}`);
    assert.equal(
      /poprawna odpowiedź|odpada|opcja [A-D]\b/i.test(hint.text),
      false,
      `Hint for ${q.id} must not spoil answers: ${hint.text}`
    );
    if (q.reportQuote) {
      assert.ok(hint.legend && hint.legend.length === 3, `Hint legend missing for ${q.id}`);
    }
  }

  const sampleSplit = splitReportSentences('Pierwsze zdanie. Drugie zdanie! Trzecie zdanie?');
  assert.deepEqual(sampleSplit, ['Pierwsze zdanie.', 'Drugie zdanie!', 'Trzecie zdanie?']);
});

test('Propositional logic, Boolean algebra, relation, and set engine verifies Kolokwium 2026/27 Arkusz 1 mathematically', () => {
  const k26 = EXAM_SETS_2026[0];
  assert.equal(k26.id, 'k26-arkusz-1');
  assert.equal(k26.questions.length, 12);

  // Q1: (p ∨ q ∨ r → ¬p) → (q ∨ r) ∧ p
  assert.equal(
    analyzeFormula('(p | q | r -> !p) -> ((q | r) & p)').classification,
    'spelnialna_nie_tautologia'
  );

  // Q2: A and C are satisfiable and not tautologies; B contradiction, D tautology
  assert.equal(analyzeFormula('(p | q) -> (!q <-> p)').classification, 'spelnialna_nie_tautologia');
  assert.equal(analyzeFormula('(p -> q) <-> (p & !q)').classification, 'sprzeczna');
  assert.equal(analyzeFormula('(p | !q) -> (!p & q)').classification, 'spelnialna_nie_tautologia');
  assert.equal(analyzeFormula('(p <-> q) <-> ((p -> q) & (q -> p))').classification, 'tautologia');

  // Q3: (p → q) ∨ (q → r) → (p → r) evaluates to 0 ONLY for C (1,1,0)
  const q3Ast = parseInfixFormula('((p -> q) | (q -> r)) -> (p -> r)');
  assert.equal(evaluateFormula(q3Ast, { p: 0, q: 0, r: 1 }), 1);
  assert.equal(evaluateFormula(q3Ast, { p: 0, q: 0, r: 0 }), 1);
  assert.equal(evaluateFormula(q3Ast, { p: 1, q: 1, r: 0 }), 0);
  assert.equal(evaluateFormula(q3Ast, { p: 0, q: 1, r: 1 }), 1);

  // Q4: (¬p ∨ q) ↔ ¬(p ∧ ¬q)
  assert.equal(analyzeFormula('(!p | q) <-> !(p & !q)').polish, '↔∨¬pq¬∧p¬q');

  // Q5: ↔ ∨ → p q → q ¬r ¬ ∧ p q
  const q5FromPn = parsePolishFormula('↔ ∨ → p q → q ¬r ¬ ∧ p q');
  const q5D = parseInfixFormula('((p -> q) | (q -> !r)) <-> !(p & q)');
  assert.equal(toPolishNotation(q5FromPn), toPolishNotation(q5D));

  // Q6: DPN of p ∧ ¬q → ¬p
  assert.equal(areFormulasEquivalent('(p & !q) -> !p', '!p | q'), true);
  assert.equal(areFormulasEquivalent('(p & !q) -> !p', '(p & !q) | (!p & q)'), false);
  assert.equal(areFormulasEquivalent('(p & !q) -> !p', 'p | q'), false);
  assert.equal(areFormulasEquivalent('(p & !q) -> !p', '!p | !q'), false);

  // Q7: Police report models
  const q7Models = analyzeFormula('(H | (S -> !T)) & (!H -> !S) & (!T -> S) & (!S -> !T)')
    .rows.filter((r) => r.result === 1)
    .map((r) => r.valuation);
  assert.deepEqual(q7Models, [
    { H: 1, S: 1, T: 1 },
    { H: 1, S: 1, T: 0 },
  ]);

  // Q8: Boolean identities
  assert.equal(areFormulasEquivalent('!y | (x & y)', 'x | !y'), true);
  assert.equal(areFormulasEquivalent('(!x & y) | !(x | y)', 'x'), false);
  assert.equal(areFormulasEquivalent('!x & (x | !y)', 'x | y'), false);
  assert.equal(areFormulasEquivalent('!(y | x | !y)', '0'), true);

  // Q9: R(x,y) <=> x + y is even on {1..10}
  const X = Array.from({ length: 10 }, (_, i) => String(i + 1));
  const pairsQ9: [string, string][] = [];
  for (let x = 1; x <= 10; x++) {
    for (let y = 1; y <= 10; y++) {
      if ((x + y) % 2 === 0) pairsQ9.push([String(x), String(y)]);
    }
  }
  const resQ9 = analyzeRelation(X, pairsQ9);
  const mapQ9 = Object.fromEntries(resQ9.properties.map((p) => [p.key, p.holds]));
  assert.equal(mapQ9.zwrotna, true);
  assert.equal(mapQ9.symetryczna, true);
  assert.equal(mapQ9.przechodnia, true);
  assert.equal(mapQ9.antysymetryczna, false);
  assert.equal(mapQ9.asymetryczna, false);
  assert.equal(mapQ9.spojna, false);

  // Q10: R(x,y) <=> x^2 >= y on {1..10}
  const pairsQ10: [string, string][] = [];
  for (let x = 1; x <= 10; x++) {
    for (let y = 1; y <= 10; y++) {
      if (x * x >= y) pairsQ10.push([String(x), String(y)]);
    }
  }
  const resQ10 = analyzeRelation(X, pairsQ10);
  const mapQ10 = Object.fromEntries(resQ10.properties.map((p) => [p.key, p.holds]));
  assert.equal(mapQ10.zwrotna, true);
  assert.equal(mapQ10.spojna, true);
  assert.equal(resQ10.isEquivalence, false);
  assert.equal(resQ10.isPartialOrder, false);

  // Q11: Set identities
  assert.equal(areFormulasEquivalent('(b & c) & !a', 'c & !(a & b & c)'), false);
  assert.equal(areFormulasEquivalent('(a & !b) & !c', 'a & !(b & !c)'), false);
  assert.equal(areFormulasEquivalent('(a & !c) & b', '(a & b) & !c'), true);
  assert.equal(areFormulasEquivalent('b & !(a & c)', '(b & !a) | (b & !c)'), true);

  // Scoring check: max points = 18; scanned sheet markings sum to 6
  const maxPoints = k26.questions.reduce((sum, q) => sum + q.correctLetters.length, 0);
  assert.equal(maxPoints, 18);

  const studentMarkings: ('A' | 'B' | 'C' | 'D')[][] = [
    ['A'],
    ['A', 'B'],
    ['A'],
    ['B'],
    ['D'],
    ['D'],
    ['B'],
    ['D'],
    ['A'],
    ['B'],
    ['C'],
    [],
  ];
  const studentTotal = k26.questions.reduce(
    (sum, q, idx) => sum + scoreExamQuestion(studentMarkings[idx], q.correctLetters).points,
    0
  );
  assert.equal(studentTotal, 6);
});
