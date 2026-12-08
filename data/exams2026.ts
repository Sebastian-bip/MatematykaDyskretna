import { ExamSet } from '@/lib/types';

const REPORT_LEGEND_HST = [
  { symbol: 'H', meaning: 'Henry popełnił samobójstwo' },
  { symbol: 'S', meaning: 'świadek był zastraszony' },
  { symbol: 'T', meaning: 'testament odnaleziono' },
];

export const EXAM_SETS_2026: ExamSet[] = [
  // =========================================================================
  // KOLOKWIUM 2026/27 — ARKUSZ 1 (12 zadań: str 1/2 + str 2/2 Wersja 4)
  // =========================================================================
  {
    id: 'k26-arkusz-1',
    year: '2026/27',
    tabLabel: 'Arkusz 1',
    shortLabel: 'Kolokwium 2026/27 · Arkusz 1 (12 zadań)',
    title: 'Matematyka dyskretna z logiką | Kolokwium 2026/27 — Arkusz 1',
    subtitle: 'Test wielokrotnego wyboru (1–2 poprawne)',
    metaLine: '12 zadań · 75 minut · +1 pkt poprawna / −1 pkt błędna / 0 pkt brak',
    description:
      'Pełny arkusz 12 zadań z 1. kolokwium z roku akademickiego 2026/27 (strona 1/2 zadania 1–6 oraz strona 2/2 Wersja 4 zadania 7–12). Każde zadanie zawiera słowniczek pojęć, rozwiązanie pisemne krok po kroku, weryfikację matematyczną oraz podgląd zdjęcia oryginalnego arkusza.',
    questions: [
      {
        id: 'k26-1-1',
        number: 1,
        title: 'Klasyfikacja formuły (tautologia / spełnialna / sprzeczna)',
        category: 'Rachunek zdań · Semantyka',
        prompt: 'Dla poniższej formuły zaznacz stwierdzenia prawdziwe. Formuła:',
        formula: '(p ∨ q ∨ r → ¬p) → (q ∨ r) ∧ p',
        options: [
          { letter: 'A', text: 'jest spełnialna i nie jest tautologią;' },
          { letter: 'B', text: 'jest tautologią i nie jest spełnialna;' },
          { letter: 'C', text: 'jest tautologią i jest spełnialna;' },
          { letter: 'D', text: 'jest sprzeczna.' },
        ],
        correctLetters: ['A'],
        photoSrc: '/assets/kolokwium-2026/arkusz-1-str1.jpg',
        photoLabel: 'Kolokwium 2026/27 — Arkusz 1 (str. 1/2, zadania 1–6)',
        glossary: [
          {
            term: 'Tautologia',
            definition:
              'Formuła przyjmująca wartość 1 dla KAŻDEGO wartościowania zmiennych. Uwaga: każda tautologia jest z definicji spełnialna, więc opcja B („jest tautologią i nie jest spełnialna”) jest zawsze wewnętrznie sprzeczna!',
          },
          {
            term: 'Formuła spełnialna',
            definition:
              'Istnieje przynajmniej jedno wartościowanie zmiennych, dla którego wartość formuły wynosi 1.',
          },
          {
            term: 'Formuła sprzeczna',
            definition:
              'Dla każdego wartościowania zmiennych wartość formuły wynosi 0.',
          },
          {
            term: 'Priorytety spójników',
            definition:
              'Głównym spójnikiem jest druga strzałka →. Lewa strona to (p ∨ q ∨ r → ¬p), a prawa strona to ((q ∨ r) ∧ p).',
          },
        ],
        steps: [
          {
            title: 'Test na tautologię — spróbuj uzyskać wartość 0',
            explanation:
              'Głównym spójnikiem jest implikacja A → B. Daje ona 0 wtedy i tylko wtedy, gdy poprzednik A = 1 oraz następnik B = 0. Aby wyzerować B = (q ∨ r) ∧ p, najprościej przyjąć p = 0, q = 0, r = 0.',
            formula: 'Podstawiamy: p = 0, q = 0, r = 0',
          },
          {
            title: 'Oblicz obie strony dla p = 0, q = 0, r = 0',
            explanation:
              'Lewa strona: (0 ∨ 0 ∨ 0 → ¬0) = (0 → 1) = 1.\nPrawa strona: (0 ∨ 0) ∧ 0 = 0 ∧ 0 = 0.\nCała implikacja: 1 → 0 = 0! Zatem formuła NIE jest tautologią.',
            formula: '[[(0 ∨ 0 ∨ 0 → 1) → (0 ∨ 0) ∧ 0]] = (1 → 0) = 0  ⇒  NIE jest tautologią',
          },
          {
            title: 'Test na spełnialność — znajdź wartościowanie dające 1',
            explanation:
              'Ustawmy p = 1, q = 1, r = 0 (albo jeszcze prościej p = 1, q = 0, r = 0). Wtedy w poprzedniku mamy (1 ∨ … → ¬1) = (1 → 0) = 0, a dla (1, 1, 0) dodatkowo prawa strona wynosi (1 ∨ 0) ∧ 1 = 1. Cała implikacja to 0 → 1 = 1!',
            formula: 'Dla p = 1, q = 1, r = 0:  (0 → 1) = 1  ⇒  JEST spełnialna',
          },
          {
            title: 'Wybór poprawnej odpowiedzi',
            explanation:
              'Formuła przyjmuje wartość 0 dla (0, 0, 0) oraz wartość 1 dla (1, 1, 0), więc jest spełnialna i nie jest tautologią.',
            formula: 'Poprawna odpowiedź: A',
          },
        ],
        finalSummary:
          'Formuła daje 0 dla (0,0,0) oraz 1 dla (1,1,0) — jest spełnialna i nie jest tautologią (A).',
      },
      {
        id: 'k26-1-2',
        number: 2,
        title: 'Wybór formuł spełnialnych niebędących tautologiami',
        category: 'Rachunek zdań · Klasyfikacja',
        prompt: 'Które z poniższych formuł są spełnialne ale nie są tautologiami:',
        options: [
          { letter: 'A', text: '(p ∨ q) → (¬q ↔ p),', isMath: true },
          { letter: 'B', text: '(p → q) ↔ p ∧ ¬q,', isMath: true },
          { letter: 'C', text: '(p ∨ ¬q) → (¬p ∧ q),', isMath: true },
          { letter: 'D', text: '(p ↔ q) ↔ (p → q) ∧ (q → p).', isMath: true },
        ],
        correctLetters: ['A', 'C'],
        photoSrc: '/assets/kolokwium-2026/arkusz-1-str1.jpg',
        photoLabel: 'Kolokwium 2026/27 — Arkusz 1 (str. 1/2, zadania 1–6)',
        glossary: [
          {
            term: 'Spełnialna i nie tautologia',
            definition:
              'W tabeli prawdy formuły musi wystąpić co najmniej jedna jedynka (1) ORAZ co najmniej jedno zero (0).',
          },
          {
            term: 'Zaprzeczenie implikacji',
            definition:
              '¬(p → q) ↔ p ∧ ¬q — w opcji B zestawiono implikację (p → q) z jej własną negacją!',
          },
          {
            term: 'Równoważność φ ↔ ¬φ',
            definition:
              'Zestawienie dowolnej formuły z jej negacją daje zawsze 0 (formuła sprzeczna).',
          },
          {
            term: 'Definicja równoważności',
            definition:
              '(p ↔ q) ↔ (p → q) ∧ (q → p) to klasyczne prawo rachunku zdań (tautologia).',
          },
        ],
        steps: [
          {
            title: 'Sprawdź opcję A: (p ∨ q) → (¬q ↔ p)',
            explanation:
              'Dla p = 1, q = 1: lewa strona (1 ∨ 1) = 1, prawa strona (0 ↔ 1) = 0, więc 1 → 0 = 0.\nDla p = 1, q = 0: lewa strona (1 ∨ 0) = 1, prawa strona (1 ↔ 1) = 1, więc 1 → 1 = 1 (dla (0,1) i (0,0) także daje 1).\nPrzyjmuje zarówno 1, jak i 0 → SPEŁNIALNA i NIE jest tautologią!',
            formula: 'A: dla (1,1) daje 0, dla (1,0) daje 1  ⇒  POPRAWNA (A)',
          },
          {
            title: 'Sprawdź opcję B: (p → q) ↔ p ∧ ¬q',
            explanation:
              'Z prawa eliminacji implikacji i de Morgana mamy p ∧ ¬q ≡ ¬(¬p ∨ q) ≡ ¬(p → q). Opcja B ma więc postać φ ↔ ¬φ, co ZAWSZE przyjmuje wartość 0! Formuła B jest SPRZECZNA (odpada).',
            formula: 'B: (p → q) ↔ ¬(p → q)  ≡  0  (sprzeczna)',
          },
          {
            title: 'Sprawdź opcję C: (p ∨ ¬q) → (¬p ∧ q)',
            explanation:
              'Zauważ, że ¬p ∧ q ≡ ¬(p ∨ ¬q), więc formuła ma postać φ → ¬φ ≡ ¬φ ≡ ¬p ∧ q.\nSprawdźmy bezpośrednio na wartościach:\n• dla p = 0, q = 1: (0 ∨ 0) → (1 ∧ 1) = 0 → 1 = 1\n• dla p = 1, q = 1: (1 ∨ 0) → (0 ∧ 1) = 1 → 0 = 0.\nPrzyjmuje 1 oraz 0 → SPEŁNIALNA i NIE jest tautologią!',
            formula: 'C: dla (0,1) daje 1, dla (1,1) daje 0  ⇒  POPRAWNA (C)',
          },
          {
            title: 'Sprawdź opcję D: (p ↔ q) ↔ (p → q) ∧ (q → p)',
            explanation:
              'Prawa strona to definicja równoważności p ↔ q — obie strony są zawsze sobie równe, więc cała formuła D przyjmuje wartość 1 w każdym wierszu tabeli. Jest TAUTOLOGIĄ (odpada).',
            formula: 'D: (p ↔ q) ↔ (p ↔ q)  ≡  1  (tautologia)',
          },
          {
            title: 'Pełna weryfikacja tabelką prawdy (A, B, C, D)',
            explanation:
              'Porównanie wszystkich 4 wierszy tabeli prawdy jednoznacznie potwierdza, że tylko A i C mają zarówno jedynki, jak i zera:',
            table: {
              headers: ['p', 'q', 'A', 'B', 'C', 'D'],
              rows: [
                ['1', '1', '0', '0', '0', '1'],
                ['1', '0', '1', '0', '0', '1'],
                ['0', '1', '1', '0', '1', '1'],
                ['0', '0', '1', '0', '0', '1'],
              ],
              caption: 'A i C mają 1 oraz 0 (poprawne); B = same 0 (sprzeczna); D = same 1 (tautologia).',
            },
          },
        ],
        finalSummary:
          'B jest sprzeczna, D to tautologia, natomiast A oraz C są spełnialne i nie są tautologiami (A, C).',
      },
      {
        id: 'k26-1-3',
        number: 3,
        title: 'Wartościowanie zerujące formułę (wartość 0)',
        category: 'Rachunek zdań · Wartościowanie',
        prompt: 'Dla którego z poniższych wartościowań wartość formuły wynosi 0?',
        formula: '(p → q) ∨ (q → r) → (p → r)',
        options: [
          { letter: 'A', text: 'v(p) = 0, v(q) = 0, v(r) = 1,', isMath: true },
          { letter: 'B', text: 'v(p) = 0, v(q) = 0, v(r) = 0,', isMath: true },
          { letter: 'C', text: 'v(p) = 1, v(q) = 1, v(r) = 0,', isMath: true },
          { letter: 'D', text: 'v(p) = 0, v(q) = 1, v(r) = 1.', isMath: true },
        ],
        correctLetters: ['C'],
        photoSrc: '/assets/kolokwium-2026/arkusz-1-str1.jpg',
        photoLabel: 'Kolokwium 2026/27 — Arkusz 1 (str. 1/2, zadania 1–6)',
        glossary: [
          {
            term: 'Kiedy A → B = 0?',
            definition:
              'Implikacja ma wartość 0 WYŁĄCZNIE wtedy, gdy lewa strona A = 1 oraz prawa strona B = 0.',
          },
          {
            term: 'Priorytet ∨ przed →',
            definition:
              'Alternatywa wiąże mocniej niż implikacja, więc formuła ma strukturę ((p → q) ∨ (q → r)) → (p → r).',
          },
          {
            term: 'Pułapka z prawem sylogizmu',
            definition:
              'Gdyby między (p → q) i (q → r) stała koniunkcja ∧, całość byłaby tautologią. Z alternatywą ∨ wystarczy p = 1 i r = 0, by wyzerować następnik, a lewa strona dla q = 1 daje 1!',
          },
        ],
        steps: [
          {
            title: 'Wyzeruj główny następnik: (p → r) = 0',
            explanation:
              'Aby cała implikacja miała wartość 0, jej następnik (p → r) MUSI wynosić 0. Implikacja p → r daje 0 wyłącznie dla v(p) = 1 oraz v(r) = 0. W wariantach A, B i D mamy v(p) = 0, więc wszystkie trzy odpadają w sekundę!',
            formula: 'p → r = 0  ⇔  v(p) = 1  ∧  v(r) = 0   ⇒   A, B, D odpadają od razu',
          },
          {
            title: 'Sprawdź jedynego kandydata — opcję C: v(p) = 1, v(q) = 1, v(r) = 0',
            explanation:
              'Obliczamy kolejno podformuły:\n• (p → q) = (1 → 1) = 1\n• (q → r) = (1 → 0) = 0\n• lewa strona (poprzednik): 1 ∨ 0 = 1\n• prawa strona (następnik): (p → r) = (1 → 0) = 0\n• cała formuła: 1 → 0 = 0! Zgadza się!',
            formula: 'C: ((1 → 1) ∨ (1 → 0)) → (1 → 0) = (1 ∨ 0) → 0 = 1 → 0 = 0  ⇒  POPRAWNA (C)',
          },
          {
            title: 'Szybka kontrola opcji A, B, D',
            explanation:
              'W każdej z opcji A, B i D zachodzi v(p) = 0, więc następnik (p → r) = (0 → r) = 1. Implikacja postaci (cokolwiek → 1) zawsze daje 1.',
            formula: 'A, B, D: v(p) = 0  ⇒  (0 → r) = 1  ⇒  całość = 1  (odpadają)',
          },
        ],
        finalSummary:
          'Tylko wartościowanie C: v(p)=1, v(q)=1, v(r)=0 zeruje następnik (p → r) i daje wartość 0 dla całej formuły.',
      },
      {
        id: 'k26-1-4',
        number: 4,
        title: 'Zapis formuły w notacji polskiej',
        category: 'Rachunek zdań · Notacja polska',
        prompt: 'Formuła w notacji polskiej ma postać:',
        formula: '(¬p ∨ q) ↔ ¬(p ∧ ¬q)',
        options: [
          { letter: 'A', text: '↔ ¬ ∧ p ¬q ∨ ¬p q,', isMath: true },
          { letter: 'B', text: '↔ ∨ ¬p q ¬ ∧ p ¬q,', isMath: true },
          { letter: 'C', text: '↔ ∨ p ¬q ¬ ∧ ¬p q,', isMath: true },
          { letter: 'D', text: '↔ ∨ ¬p q ∧ p q.', isMath: true },
        ],
        correctLetters: ['B'],
        photoSrc: '/assets/kolokwium-2026/arkusz-1-str1.jpg',
        photoLabel: 'Kolokwium 2026/27 — Arkusz 1 (str. 1/2, zadania 1–6)',
        glossary: [
          {
            term: 'Kolejność pre-order (T-1.6)',
            definition:
              'Korzeń → Lewe poddrzewo → Prawe poddrzewo. Nie wolno zamieniać kolejności lewej i prawej strony równoważności (dlatego A odpada).',
          },
          {
            term: 'Negacja ¬',
            definition:
              'Spójnik jednoargumentowy — stoi bezpośrednio przed podformułą, którą neguje (¬p albo ¬(p ∧ ¬q)).',
          },
        ],
        steps: [
          {
            title: 'Narysuj drzewo struktury formuły',
            explanation:
              'Głównym spójnikiem (korzeniem) jest ↔. Lewym poddrzewem jest (¬p ∨ q), a prawym poddrzewem jest ¬(p ∧ ¬q).',
            treeFormula: '(!p | q) <-> !(p & !q)',
          },
          {
            title: 'Przetłumacz lewe poddrzewo: (¬p ∨ q)',
            explanation:
              'Korzeń lewego poddrzewa to ∨, lewe dziecko to ¬p, a prawe to q:',
            formula: 'Lewe poddrzewo:  ∨ ¬p q',
          },
          {
            title: 'Przetłumacz prawe poddrzewo: ¬(p ∧ ¬q)',
            explanation:
              'Na zewnątrz stoi negacja ¬, pod nią koniunkcja ∧, której lewym dzieckiem jest p, a prawym ¬q:',
            formula: 'Prawe poddrzewo:  ¬ ∧ p ¬q',
          },
          {
            title: 'Złóż całość i odrzuć błędy w A, C, D',
            explanation:
              'Łączymy ↔ + lewe + prawe → otrzymujemy dokładnie opcję B.\n• A zamienia miejscami lewe i prawe poddrzewo.\n• C neguje złe zmienne (q oraz p po złej stronie).\n• D gubi negację przed (p ∧ q) oraz przed q.',
            formula: '↔  ∨ ¬p q  ¬ ∧ p ¬q   ⇒   Poprawna odpowiedź: B',
          },
        ],
        finalSummary:
          'Przejście pre-order (korzeń → lewe → prawe) daje ↔ ∨ ¬p q ¬ ∧ p ¬q (odpowiedź B).',
      },
      {
        id: 'k26-1-5',
        number: 5,
        title: 'Odczyt formuły z notacji polskiej',
        category: 'Rachunek zdań · Notacja polska',
        prompt: 'Poniżej podana formuła w notacji polskiej jest równoważna formule:',
        formula: '↔ ∨ → p q → q ¬r ¬ ∧ p q',
        options: [
          { letter: 'A', text: '(p → q) ∨ (q → r) ↔ ¬(p ∧ q),', isMath: true },
          { letter: 'B', text: '(p → ¬q) ∨ (q → r) ↔ ¬(p ∧ q),', isMath: true },
          { letter: 'C', text: '(p → ¬q) ∨ (q → ¬r) ↔ (p ∧ q),', isMath: true },
          { letter: 'D', text: '(p → q) ∨ (q → ¬r) ↔ ¬(p ∧ q).', isMath: true },
        ],
        correctLetters: ['D'],
        photoSrc: '/assets/kolokwium-2026/arkusz-1-str1.jpg',
        photoLabel: 'Kolokwium 2026/27 — Arkusz 1 (str. 1/2, zadania 1–6)',
        glossary: [
          {
            term: 'Metoda odczytu blokami',
            definition:
              'Każdy spójnik dwuargumentowy (∧, ∨, →, ↔) pobiera 2 kolejne podformuły, a negacja ¬ pobiera dokładnie 1 podformułę.',
          },
          {
            term: '„Równoważna” w notacji polskiej',
            definition:
              'W zadaniach zamiany notacji polskiej na infiksową szukamy dokładnego odpowiednika składniowego (tego samego drzewa struktury).',
          },
        ],
        steps: [
          {
            title: 'Wyznacz spójnik główny i podział na dwa bloki',
            explanation:
              'Pierwszym symbolem jest ↔, więc całość ma postać [BLOK_1] ↔ [BLOK_2].',
            formula: '↔  [∨ → p q → q ¬r]   [¬ ∧ p q]',
          },
          {
            title: 'Rozkoduj BLOK_1: ∨ → p q → q ¬r',
            explanation:
              'Zaczyna się od ∨, więc pobiera dwa argumenty:\n• pierwszy argument: → p q = (p → q)\n• drugi argument: → q ¬r = (q → ¬r)\nRazem BLOK_1 = (p → q) ∨ (q → ¬r).',
            formula: 'BLOK_1 = (p → q) ∨ (q → ¬r)',
          },
          {
            title: 'Rozkoduj BLOK_2: ¬ ∧ p q',
            explanation:
              'Zewnętrzna negacja ¬ pobiera jedną podformułę ∧ p q = (p ∧ q), co daje ¬(p ∧ q).',
            formula: 'BLOK_2 = ¬(p ∧ q)',
          },
          {
            title: 'Złóż całość i porównaj drzewo struktury',
            explanation:
              'Łącząc oba bloki główną równoważnością ↔, otrzymujemy dokładnie formułę D: (p → q) ∨ (q → ¬r) ↔ ¬(p ∧ q).',
            formula: '(p → q) ∨ (q → ¬r) ↔ ¬(p ∧ q)   ⇒   Poprawna odpowiedź: D',
            treeFormula: '((p -> q) | (q -> !r)) <-> !(p & q)',
            note: 'W zadaniach z notacji polskiej pytamy o dokładny odpowiednik składniowy (to samo drzewo struktury), dlatego jedyną poprawną odpowiedzią jest D — opcja A pomija negację ¬ przed r (choć ciekawostką semantyczną jest, że zarówno (p → q) ∨ (q → r), jak i (p → q) ∨ (q → ¬r) są tautologiami).',
          },
        ],
        finalSummary:
          'Rozkodowanie drzewa z notacji polskiej daje dokładnie (p → q) ∨ (q → ¬r) ↔ ¬(p ∧ q) (odpowiedź D).',
      },
      {
        id: 'k26-1-6',
        number: 6,
        title: 'Dysjunkcyjna postać normalna (DPN)',
        category: 'Rachunek zdań · Postacie normalne',
        prompt: 'Dysjunkcyjna postać normalna formuły jest następująca:',
        formula: 'p ∧ ¬q → ¬p',
        options: [
          { letter: 'A', text: '(p ∧ ¬q) ∨ (¬p ∧ q),', isMath: true },
          { letter: 'B', text: 'p ∨ q,', isMath: true },
          { letter: 'C', text: '¬p ∨ ¬q,', isMath: true },
          { letter: 'D', text: '¬p ∨ q.', isMath: true },
        ],
        correctLetters: ['D'],
        photoSrc: '/assets/kolokwium-2026/arkusz-1-str1.jpg',
        photoLabel: 'Kolokwium 2026/27 — Arkusz 1 (str. 1/2, zadania 1–6)',
        glossary: [
          {
            term: 'DPN (Dysjunkcyjna Postać Normalna)',
            definition:
              'Alternatywa (∨) koniunkcji (∧) literałów. Pojedynczy literał (np. ¬p lub q) jest pełnoprawną 1-elementową koniunkcją, więc ¬p ∨ q jest poprawną DPN!',
          },
          {
            term: 'Eliminacja implikacji',
            definition: '(A → B) ≡ (¬A ∨ B).',
          },
          {
            term: 'Prawo de Morgana i idempotencja',
            definition:
              '¬(p ∧ ¬q) ≡ ¬p ∨ ¬¬q ≡ ¬p ∨ q, a następnie z idempotencji ¬p ∨ ¬p ≡ ¬p.',
          },
        ],
        steps: [
          {
            title: 'Wyłącz implikację wzorem (A → B) ≡ (¬A ∨ B)',
            explanation:
              'Koniunkcja ∧ wiąże mocniej niż implikacja →, więc poprzednikiem jest (p ∧ ¬q), a następnikiem ¬p:',
            formula: '(p ∧ ¬q) → ¬p  ≡  ¬(p ∧ ¬q) ∨ ¬p',
          },
          {
            title: 'Zastosuj prawo de Morgana i podwójną negację',
            explanation:
              'Wprowadzamy zewnętrzną negację ¬ do nawiasu (p ∧ ¬q), zamieniając ∧ na ∨:',
            formula: '¬(p ∧ ¬q) ∨ ¬p  ≡  (¬p ∨ ¬¬q) ∨ ¬p  ≡  ¬p ∨ q ∨ ¬p',
          },
          {
            title: 'Uprość z przemienności i idempotencji (¬p ∨ ¬p ≡ ¬p)',
            explanation:
              'Dwa wystąpienia literału ¬p zlewają się w jedno. Otrzymujemy ¬p ∨ q — alternatywę dwóch literałów, czyli prostą i gotową postać DPN (odpowiedź D)!',
            formula: '¬p ∨ q ∨ ¬p  ≡  ¬p ∨ q   ⇒   Poprawna odpowiedź: D',
          },
          {
            title: 'Kontrola tabelką prawdy (100% pewności)',
            explanation:
              'Sprawdźmy wszystkie 4 wiersze dla p ∧ ¬q → ¬p oraz opcji A, B, C, D:',
            table: {
              headers: ['p', 'q', 'p ∧ ¬q → ¬p', 'A', 'B: p∨q', 'C: ¬p∨¬q', 'D: ¬p∨q'],
              rows: [
                ['1', '1', '1', '0', '1', '0', '1'],
                ['1', '0', '0', '1', '1', '1', '0'],
                ['0', '1', '1', '1', '1', '1', '1'],
                ['0', '0', '1', '0', '0', '1', '1'],
              ],
              highlightLastCol: true,
              caption: 'Jedynie kolumna D pokrywa się z kolumną p ∧ ¬q → ¬p we wszystkich 4 wierszach!',
            },
          },
        ],
        finalSummary:
          '(p ∧ ¬q) → ¬p ≡ ¬(p ∧ ¬q) ∨ ¬p ≡ ¬p ∨ q ∨ ¬p ≡ ¬p ∨ q — jedyna poprawna odpowiedź to D.',
      },
      {
        id: 'k26-1-7',
        number: 7,
        title: 'Wnioskowanie z raportu policji (Henry, świadek, testament)',
        category: 'Rachunek zdań · Wnioskowanie',
        prompt:
          'Co komendant policji może wywnioskować z powyższego raportu (poza oczywistym faktem, że należy zwolnić aspiranta)?',
        reportQuote:
          'Henry popełnił samobójstwo lub też, jeśli świadek był zastraszony, to testamentu nie odnaleziono. Jeśli Henry nie popełnił samobójstwa, to świadek nie był zastraszony. Jeśli testamentu nie odnaleziono, to świadek był zastraszony. Jeśli świadek nie był zastraszony, to testamentu nie odnaleziono.',
        reportBreakdown: {
          legend: REPORT_LEGEND_HST,
          items: [
            {
              sentence:
                'Henry popełnił samobójstwo lub też, jeśli świadek był zastraszony, to testamentu nie odnaleziono.',
              formula: 'H ∨ (S → ¬T)',
              note: '„lub też” = ∨, „jeśli …, to …” = →',
            },
            {
              sentence: 'Jeśli Henry nie popełnił samobójstwa, to świadek nie był zastraszony.',
              formula: '¬H → ¬S',
            },
            {
              sentence: 'Jeśli testamentu nie odnaleziono, to świadek był zastraszony.',
              formula: '¬T → S',
            },
            {
              sentence: 'Jeśli świadek nie był zastraszony, to testamentu nie odnaleziono.',
              formula: '¬S → ¬T',
            },
          ],
        },
        options: [
          { letter: 'A', text: 'Henry nie popełnił samobójstwa i testamentu nie odnaleziono.' },
          { letter: 'B', text: 'Henry popełnił samobójstwo i świadek nie był zastraszony.' },
          { letter: 'C', text: 'Świadek był zastraszony i Henry popełnił samobójstwo.' },
          { letter: 'D', text: 'Świadek był zastraszony i Henry nie popełnił samobójstwa.' },
        ],
        correctLetters: ['C'],
        photoSrc: '/assets/kolokwium-2026/arkusz-1-str2.jpg',
        photoLabel: 'Kolokwium 2026/27 — Arkusz 1 (str. 2/2, Wersja 4, zadania 7–12)',
        glossary: [
          {
            term: 'H, S, T (oznaczenia zmiennych)',
            definition:
              'H = Henry popełnił samobójstwo, S = świadek był zastraszony, T = testament odnaleziono.',
          },
          {
            term: 'Konsekwencja logiczna (Γ ⊨ φ)',
            definition:
              'Wniosek jest pewny TYLKO wtedy, gdy zachodzi w KAŻDYM modelu (wartościowaniu) spełniającym jednocześnie wszystkie 4 zdania raportu.',
          },
        ],
        steps: [
          {
            title: 'Przetłumacz 4 zdania raportu na formuły',
            explanation: 'Wszystkie 4 zdania raportu przyjmują wartość 1:',
            formula: '(1) H ∨ (S → ¬T)    (2) ¬H → ¬S    (3) ¬T → S    (4) ¬S → ¬T',
          },
          {
            title: 'Wykorzystaj sprzeczność w zdaniach (4) i (3) → wyznacz S',
            explanation:
              'Załóżmy nie wprost, że świadek NIE był zastraszony (S = 0). Wtedy ze zdania (4) ¬0 → ¬T (czyli 1 → ¬T) wynika ¬T = 1, czyli T = 0 (testamentu nie odnaleziono). Ale wtedy ze zdania (3) ¬0 → S (czyli 1 → S) wynika S = 1 — sprzeczność! Zatem S MUSI wynosić 1.',
            formula: 'S = 0 ⇒ T = 0 (z 4) ⇒ S = 1 (z 3)  ⚡  ⇒  S = 1 (świadek BYŁ zastraszony)',
          },
          {
            title: 'Wykorzystaj zdanie (2) → wyznacz H',
            explanation:
              'Skoro wiemy już, że S = 1, to ¬S = 0. W implikacji (2) ¬H → ¬S mamy więc ¬H → 0 = 1. Aby taka implikacja była prawdziwa, poprzednik ¬H musi wynosić 0, czyli H = 1 (Henry popełnił samobójstwo).',
            formula: '¬H → 0 = 1  ⇒  ¬H = 0  ⇒  H = 1 (Henry popełnił samobójstwo)',
          },
          {
            title: 'Sprawdź wartość T (dlaczego T nie jest wyznaczone?)',
            explanation:
              'Podstawmy H = 1 oraz S = 1 do wszystkich 4 zdań:\n• (1) 1 ∨ (1 → ¬T) = 1 (prawda zarówno dla T = 1, jak i T = 0!)\n• (2) 0 → 0 = 1\n• (3) ¬T → 1 = 1 (prawda dla obu wartości T!)\n• (4) 0 → ¬T = 1 (prawda dla obu wartości T!)\nZatem zarówno (H=1, S=1, T=1), jak i (H=1, S=1, T=0) są modelami raportu. Pewne są dokładnie S = 1 oraz H = 1.',
            formula: 'Pewne są: S = 1 oraz H = 1   ⇒   Poprawna odpowiedź: C',
          },
        ],
        finalSummary:
          'Ze zdań (3) i (4) wynika S = 1, ze zdania (2) wynika H = 1 (zmienna T może być 0 lub 1) — odpowiedź C.',
      },
      {
        id: 'k26-1-8',
        number: 8,
        title: 'Tożsamości w dowolnej algebrze Boole’a',
        category: 'Algebry Boole’a · Prawa',
        prompt:
          'Niech B oznacza dowolną algebrę Boole’a. Które z poniższych relacji są spełnione dla dowolnych x, y ∈ B:',
        options: [
          { letter: 'A', text: "y' + x · y = x + y',", isMath: true },
          { letter: 'B', text: "x' · y + (x + y)' = x,", isMath: true },
          { letter: 'C', text: "x' · (x + y') = x + y,", isMath: true },
          { letter: 'D', text: "(y + x + y')' = 0.", isMath: true },
        ],
        correctLetters: ['A', 'D'],
        photoSrc: '/assets/kolokwium-2026/arkusz-1-str2.jpg',
        photoLabel: 'Kolokwium 2026/27 — Arkusz 1 (str. 2/2, Wersja 4, zadania 7–12)',
        glossary: [
          {
            term: 'Rozdzielność + względem ·',
            definition:
              "W algebrze Boole’a dodawanie rozdziela się względem mnożenia: a + (b · c) = (a + b) · (a + c)! To klucz do ekspresowego przekształcenia A.",
          },
          {
            term: 'Prawa de Morgana',
            definition: "(x + y)' = x' · y'  oraz  (x · y)' = x' + y'.",
          },
          {
            term: 'Prawa dopełnienia',
            definition: "y + y' = 1,  x · x' = 0  oraz  1' = 0,  0' = 1.",
          },
          {
            term: 'Test zer i jedynek {0, 1}',
            definition:
              'Aby błyskawicznie obalić fałszywy wzór, podstaw najprostsze wartości z B = {0, 1}, np. x = 0, y = 0.',
          },
        ],
        steps: [
          {
            title: "Sprawdź A: y' + x · y = x + y'",
            explanation:
              "Stosujemy prawo rozdzielności dodawania + względem mnożenia ·, a potem prawo dopełnienia y' + y = 1:",
            formula: "y' + x · y = (y' + x) · (y' + y) = (y' + x) · 1 = x + y'  ⇒  POPRAWNA (A)",
          },
          {
            title: "Sprawdź B: x' · y + (x + y)' = x",
            explanation:
              "Z prawa de Morgana (x + y)' = x' · y', więc lewa strona upraszcza się do x' · (y + y') = x' · 1 = x' ≠ x. Kontrprzykład x = 0, y = 0: L = 1 · 0 + 0' = 1 ≠ 0 = P.",
            formula: "L = x' · (y + y') = x' ≠ x   |   dla (0,0): 1 ≠ 0  (odpada)",
          },
          {
            title: "Sprawdź C: x' · (x + y') = x + y",
            explanation:
              "Z rozdzielności mnożenia względem dodawania: x' · x + x' · y' = 0 + x' · y' = (x + y)' ≠ x + y. Kontrprzykład x = 0, y = 0: L = 1 · (0 + 1) = 1 ≠ 0 = P.",
            formula: "L = (x + y)' ≠ x + y   |   dla (0,0): 1 ≠ 0  (odpada)",
          },
          {
            title: "Sprawdź D: (y + x + y')' = 0",
            explanation:
              "Z przemienności i łączności dodawania łączymy y z y': y + x + y' = x + (y + y') = x + 1 = 1. Dopełnienie jedności to zawsze zero: 1' = 0!",
            formula: "(y + x + y')' = (x + (y + y'))' = (x + 1)' = 1' = 0  ⇒  POPRAWNA (D)",
          },
        ],
        finalSummary:
          'W każdej algebrze Boole’a zachodzą tożsamości A (rozdzielność + względem ·) oraz D (dopełnienie sumy równej 1 daje 0).',
      },
      {
        id: 'k26-1-9',
        number: 9,
        title: 'Własności relacji parzystości sumy x + y w ℕ',
        category: 'Zbiory i relacje · Własności relacji',
        prompt: 'W zbiorze liczb naturalnych ℕ określona jest relacja R. Relacja R spełnia warunki:',
        formula: 'R(x, y) ⇔ x + y jest parzyste',
        options: [
          { letter: 'A', text: 'Jest symetryczna i przechodnia.' },
          { letter: 'B', text: 'Jest zwrotna i spójna.' },
          { letter: 'C', text: 'Jest zwrotna i nie jest antysymetryczna.' },
          { letter: 'D', text: 'Jest asymetryczna i przechodnia.' },
        ],
        correctLetters: ['A', 'C'],
        photoSrc: '/assets/kolokwium-2026/arkusz-1-str2.jpg',
        photoLabel: 'Kolokwium 2026/27 — Arkusz 1 (str. 2/2, Wersja 4, zadania 7–12)',
        glossary: [
          {
            term: 'Parzystość sumy x + y',
            definition:
              'Suma x + y jest parzysta dokładnie wtedy, gdy x i y mają tę samą parzystość (obie parzyste lub obie nieparzyste) — to relacja równoważności!',
          },
          {
            term: 'Antysymetria',
            definition:
              '∀x, y: (xRy ∧ yRx) ⇒ x = y. Jeśli znajdziesz dwie różne liczby x ≠ y w obustronnej relacji, antysymetria NIE zachodzi.',
          },
          {
            term: 'Asymetria',
            definition:
              '∀x, y: xRy ⇒ ¬(yRx). Żadna relacja zwrotna (w zbiorze niepustym) nie może być asymetryczna, bo xRx przeczy definicji.',
          },
          {
            term: 'Spójność',
            definition: '∀x, y (x ≠ y): xRy ∨ yRx.',
          },
        ],
        steps: [
          {
            title: 'Sprawdź zwrotność, symetrię i przechodniość',
            explanation:
              '• Zwrotność: dla każdego x ∈ ℕ suma x + x = 2x jest parzysta ⇒ ZWROTNA ✓.\n• Symetria: dodawanie jest przemienne (x + y = y + x), więc jeśli x + y jest parzyste, to y + x też ⇒ SYMETRYCZNA ✓.\n• Przechodniość: jeśli x + y = 2k oraz y + z = 2m, to x + z = (x + y) + (y + z) − 2y = 2(k + m − y) jest parzyste ⇒ PRZECHODNIA ✓.',
            formula: 'ZWROTNA ✓  |  SYMETRYCZNA ✓  |  PRZECHODNIA ✓  ⇒  POPRAWNA (A)',
          },
          {
            title: 'Sprawdź antysymetrię (ocena opcji C)',
            explanation:
              'Weźmy x = 1 oraz y = 3 (1 ≠ 3). Zarówno 1 + 3 = 4, jak i 3 + 1 = 4 są parzyste, więc R(1, 3) i R(3, 1) zachodzą jednocześnie mimo 1 ≠ 3. Relacja NIE jest antysymetryczna! Skoro jest zwrotna i nie jest antysymetryczna, opcja C jest prawdziwa.',
            formula: 'R(1, 3) ∧ R(3, 1), ale 1 ≠ 3  ⇒  NIE jest antysymetryczna  ⇒  POPRAWNA (C)',
          },
          {
            title: 'Obal spójność (opcja B) oraz asymetrię (opcja D)',
            explanation:
              '• Spójność ✗: dla x = 1 i y = 2 suma 1 + 2 = 3 jest nieparzysta, więc nie zachodzi ani R(1, 2), ani R(2, 1) (B odpada).\n• Asymetria ✗: zachodzi np. R(1, 1) (albo para (1, 3) i (3, 1)), co bezpośrednio przeczy asymetrii (D odpada).',
            formula: 'SPÓJNA ✗ (kontrprzykład 1, 2)  |  ASYMETRYCZNA ✗ (pętla R(1, 1))',
          },
        ],
        finalSummary:
          'Relacja „x + y jest parzyste” jest zwrotna, symetryczna, przechodnia oraz nie jest antysymetryczna — poprawne są A i C.',
      },
      {
        id: 'k26-1-10',
        number: 10,
        title: 'Własności relacji x² ≥ y w zbiorze {1, …, 10}',
        category: 'Zbiory i relacje · Własności relacji',
        prompt:
          'W zbiorze X = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10} określona jest relacja R. Relacja R spełnia warunki:',
        formula: 'R(x, y) ⇔ x² ≥ y',
        options: [
          { letter: 'A', text: 'Jest relacją równoważności.' },
          { letter: 'B', text: 'Jest zwrotna.' },
          { letter: 'C', text: 'Jest relacją porządku częściowego.' },
          { letter: 'D', text: 'Jest spójna.' },
        ],
        correctLetters: ['B', 'D'],
        photoSrc: '/assets/kolokwium-2026/arkusz-1-str2.jpg',
        photoLabel: 'Kolokwium 2026/27 — Arkusz 1 (str. 2/2, Wersja 4, zadania 7–12)',
        glossary: [
          {
            term: 'Zwrotność',
            definition: '∀x ∈ X: x² ≥ x (dla liczb naturalnych ≥ 1 zawsze spełnione).',
          },
          {
            term: 'Spójność',
            definition:
              'Dla każdych dwóch różnych elementów x ≠ y zachodzi R(x, y) lub R(y, x).',
          },
          {
            term: 'Relacja równoważności',
            definition: 'Zwrotna + symetryczna + przechodnia.',
          },
          {
            term: 'Porządek częściowy',
            definition: 'Zwrotna + antysymetryczna + przechodnia.',
          },
        ],
        steps: [
          {
            title: 'Sprawdź zwrotność: ∀x ∈ {1, …, 10}  x² ≥ x',
            explanation:
              'Każdy element x ∈ X spełnia x ≥ 1, więc mnożąc obie strony przez dodatnie x otrzymujemy x² ≥ x. Zatem R(x, x) zachodzi dla każdego x ∈ X.',
            formula: '∀x ∈ X: x ≥ 1 ⇒ x² ≥ x  ⇒  ZWROTNA ✓  ⇒  POPRAWNA (B)',
          },
          {
            title: 'Sprawdź spójność: ∀x, y ∈ X (x ≠ y)  R(x, y) ∨ R(y, x)',
            explanation:
              'Weźmy dowolne dwa różne elementy x, y ∈ X. Jedna z nich jest większa — bez straty ogólności załóżmy x > y. Wtedy x² ≥ x > y, więc x² ≥ y, czyli R(x, y) zachodzi! (Gdyby y > x, analogicznie zachodziłoby R(y, x)).',
            formula: 'x > y ⇒ x² ≥ x > y ⇒ R(x, y)  ⇒  SPÓJNA ✓  ⇒  POPRAWNA (D)',
          },
          {
            title: 'Obal relację równoważności (A) i porządek częściowy (C)',
            explanation:
              '• Symetria ✗: R(2, 1) zachodzi (2² = 4 ≥ 1), ale R(1, 2) nie zachodzi (1² = 1 < 2) ⇒ NIE jest relacją równoważności (A odpada).\n• Antysymetria ✗: R(2, 3) zachodzi (4 ≥ 3) i R(3, 2) zachodzi (9 ≥ 2), mimo że 2 ≠ 3 ⇒ NIE jest porządkiem częściowym (C odpada).\n• Dodatkowo brak przechodniości: R(2, 4) (4 ≥ 4) i R(4, 10) (16 ≥ 10), ale ¬R(2, 10) (4 < 10)!',
            formula: 'SYMETRIA ✗ (2, 1)  |  ANTYSYMETRIA ✗ (2, 3)  |  PRZECHODNIOŚĆ ✗ (2, 4, 10)',
          },
        ],
        finalSummary:
          'Relacja x² ≥ y na {1, …, 10} jest zwrotna (B) i spójna (D), ale nie jest symetryczna, antysymetryczna ani przechodnia.',
      },
      {
        id: 'k26-1-11',
        number: 11,
        title: 'Tożsamości rachunku zbiorów dla dowolnych A, B, C',
        category: 'Zbiory i relacje · Działania na zbiorach',
        prompt: 'Które z poniższych relacji są prawdziwe dla dowolnych zbiorów A, B, C?',
        options: [
          { letter: 'A', text: '(B ∩ C) \\ A = C \\ (A ∩ B ∩ C).', isMath: true },
          { letter: 'B', text: '(A \\ B) \\ C = A \\ (B \\ C).', isMath: true },
          { letter: 'C', text: '(A \\ C) ∩ B = (A ∩ B) \\ C.', isMath: true },
          { letter: 'D', text: 'B \\ (A ∩ C) = (B \\ A) ∪ (B \\ C).', isMath: true },
        ],
        correctLetters: ['C', 'D'],
        photoSrc: '/assets/kolokwium-2026/arkusz-1-str2.jpg',
        photoLabel: 'Kolokwium 2026/27 — Arkusz 1 (str. 2/2, Wersja 4, zadania 7–12)',
        glossary: [
          {
            term: 'Prawo de Morgana dla różnicy (T-3.4)',
            definition:
              'B \\ (A ∩ C) = (B \\ A) ∪ (B \\ C) oraz B \\ (A ∪ C) = (B \\ A) ∩ (B \\ C).',
          },
          {
            term: 'Metoda elementowa',
            definition:
              'Zamieniamy ∩ na ∧, ∪ na ∨ oraz X \\ Y na (x ∈ X ∧ x ∉ Y), po czym korzystamy ze znanych praw rachunku zdań.',
          },
          {
            term: 'Brak łączności różnicy',
            definition:
              'Różnica zbiorów NIE jest łączna: (A \\ B) \\ C ≠ A \\ (B \\ C) już dla A = B = C = {1}.',
          },
        ],
        steps: [
          {
            title: 'Obal A kontrprzykładem: (B ∩ C) \\ A = C \\ (A ∩ B ∩ C)',
            explanation:
              'Podstawmy A = ∅, B = ∅, C = {1}.\nLewa strona: (∅ ∩ {1}) \\ ∅ = ∅.\nPrawa strona: {1} \\ (∅ ∩ ∅ ∩ {1}) = {1} \\ ∅ = {1}.\nOtrzymujemy ∅ ≠ {1} — fałsz!',
            formula: 'A: dla A = B = ∅, C = {1}:  ∅ ≠ {1}  (odpada)',
          },
          {
            title: 'Obal B kontrprzykładem: (A \\ B) \\ C = A \\ (B \\ C)',
            explanation:
              'Różnica zbiorów nie jest łączna! Podstawmy A = {1}, B = {1}, C = {1}.\nLewa strona: ({1} \\ {1}) \\ {1} = ∅ \\ {1} = ∅.\nPrawa strona: {1} \\ ({1} \\ {1}) = {1} \\ ∅ = {1}.\nOtrzymujemy ∅ ≠ {1} — fałsz!',
            formula: 'B: dla A = B = C = {1}:  ∅ ≠ {1}  (odpada)',
          },
          {
            title: 'Udowodnij C metodą elementową: (A \\ C) ∩ B = (A ∩ B) \\ C',
            explanation:
              'Korzystamy z przemienności i łączności koniunkcji ∧:\nx ∈ (A \\ C) ∩ B  ⇔  (x ∈ A ∧ x ∉ C) ∧ x ∈ B  ⇔  (x ∈ A ∧ x ∈ B) ∧ x ∉ C  ⇔  x ∈ (A ∩ B) \\ C.',
            formula: 'C: prawdziwe dla dowolnych A, B, C  ⇒  POPRAWNA (C)',
          },
          {
            title: 'Udowodnij D prawem de Morgana (T-3.4): B \\ (A ∩ C) = (B \\ A) ∪ (B \\ C)',
            explanation:
              'Rozpisujemy z definicji różnicy i prawa de Morgana:\nx ∈ B \\ (A ∩ C)  ⇔  x ∈ B ∧ ¬(x ∈ A ∧ x ∈ C)  ⇔  x ∈ B ∧ (x ∉ A ∨ x ∉ C)  ⇔  (x ∈ B ∧ x ∉ A) ∨ (x ∈ B ∧ x ∉ C)  ⇔  x ∈ (B \\ A) ∪ (B \\ C).',
            formula: 'D: Prawo de Morgana dla różnicy (T-3.4)  ⇒  POPRAWNA (D)',
          },
        ],
        finalSummary:
          'Prawdziwe dla dowolnych zbiorów A, B, C są równości C (przemienność/łączność ∧) oraz D (prawo de Morgana dla różnicy).',
      },
      {
        id: 'k26-1-12',
        number: 12,
        title: 'Prawdziwość zdań z kwantyfikatorami na ℕ, ℤ, ℝ',
        category: 'Rachunek predykatów · Kwantyfikatory',
        prompt:
          'Które z poniższych zdań są prawdziwe (ℕ = {1, 2, …}, ℤ, ℝ to zbiory liczb całkowitych i rzeczywistych)?',
        options: [
          { letter: 'A', text: '∀x ∈ ℤ  ∃y ∈ ℤ  ∀z ∈ ℕ   x = 3 + y ∧ y < z.', isMath: true },
          { letter: 'B', text: '∀x ∈ ℤ  ∀z ∈ ℕ  ∃y ∈ ℤ   x = 3 + y ∧ y < z.', isMath: true },
          { letter: 'C', text: '∀x ∈ ℤ  ∃y ∈ ℝ   x² = y².', isMath: true },
          { letter: 'D', text: '∃y ∈ ℝ  ∀x ∈ ℤ   x² ≠ y².', isMath: true },
        ],
        correctLetters: ['C', 'D'],
        photoSrc: '/assets/kolokwium-2026/arkusz-1-str2.jpg',
        photoLabel: 'Kolokwium 2026/27 — Arkusz 1 (str. 2/2, Wersja 4, zadania 7–12)',
        glossary: [
          {
            term: 'Pułapka jednoznacznego y (w A i B)',
            definition:
              'Równanie x = 3 + y narzuca y = x − 3 w sposób całkowicie sztywny! Nawet gdy ∃y stoi po ∀z (jak w B), nie mamy żadnego wyboru poza y = x − 3.',
          },
          {
            term: 'ℕ = {1, 2, 3, …}',
            definition: 'Najmniejszą liczbą naturalną w tym kursie jest 1.',
          },
          {
            term: 'Inkluzja ℤ ⊂ ℝ',
            definition:
              'Każda liczba całkowita jest liczbą rzeczywistą, ale istnieją liczby rzeczywiste niecałkowite (np. 0,5), których kwadrat nie może być kwadratem żadnego x ∈ ℤ.',
          },
        ],
        steps: [
          {
            title: 'Obal A i B wspólnym kontrprzykładem: x = 4 ∈ ℤ, z = 1 ∈ ℕ',
            explanation:
              'W obu zdaniach warunek x = 3 + y wymusza JEDNOZNACZNIE y = x − 3 (nie mamy swobody wyboru y zależnie od z!). Jeśli podstawimy x = 4 ∈ ℤ oraz z = 1 ∈ ℕ, to jedynym kandydatem jest y = 4 − 3 = 1. Sprawdzamy drugi człon koniunkcji: y < z daje 1 < 1 — FAŁSZ!\nSkoro B jest fałszywe (bo dla x = 4, z = 1 nie istnieje żadne y), to silniejsze od niego A jest tym bardziej fałszywe!',
            formula: 'Kontrprzykład x = 4, z = 1  ⇒  y = 1, ale 1 ≮ 1  ⇒  A i B są FAŁSZYWE',
          },
          {
            title: 'Udowodnij C: ∀x ∈ ℤ  ∃y ∈ ℝ   x² = y²',
            explanation:
              'Dla dowolnej liczby całkowitej x ∈ ℤ wystarczy wybrać y := x (lub y := −x). Ponieważ ℤ ⊂ ℝ, wybrana liczba y należy do ℝ i spełnia x² = y².',
            formula: 'Wybór y := x ∈ ℝ  ⇒  x² = x² = y²  ⇒  PRAWDA (C)',
          },
          {
            title: 'Udowodnij D: ∃y ∈ ℝ  ∀x ∈ ℤ   x² ≠ y²',
            explanation:
              'Musimy wskazać JEDNĄ konkretną liczbę rzeczywistą y ∈ ℝ, której kwadrat nigdy nie będzie równy kwadratowi żadnej liczby całkowitej x ∈ ℤ. Wybierzmy np. y := 1/2 = 0,5 ∈ ℝ! Wtedy y² = 0,25 ∉ ℤ, podczas gdy dla każdego x ∈ ℤ mamy x² ∈ ℤ (0, 1, 4, 9, …). Zatem x² ≠ 0,25 dla wszystkich x ∈ ℤ!',
            formula: 'Wybór y := 0,5 ∈ ℝ  ⇒  y² = 0,25 ∉ ℤ, a ∀x ∈ ℤ: x² ∈ ℤ  ⇒  PRAWDA (D)',
          },
        ],
        finalSummary:
          'Równanie x = 3 + y wymusza y = x − 3, co obala A i B (dla x = 4, z = 1); prawdziwe są C (y := x ∈ ℝ) oraz D (np. y := 0,5 ∈ ℝ).',
      },
    ],
  },
];
