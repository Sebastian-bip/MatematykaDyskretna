import type { ExamQuestion } from './types';

export interface ExamHintPayload {
  text: string;
  legend?: { symbol: string; meaning: string }[];
}

export function splitReportSentences(reportQuote: string): string[] {
  return reportQuote
    .trim()
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function getExamHint(question: ExamQuestion): ExamHintPayload {
  const legend = question.reportBreakdown?.legend;

  if (question.examHint) {
    return { text: question.examHint, legend };
  }

  if (question.reportBreakdown || question.category.includes('Wnioskowanie')) {
    return {
      text: 'Zapisz każde z 4 zdań raportu jako prawdziwą formułę (= 1). Poszukaj pary implikacji, która nie wprost wyklucza jedną wartość logiczną, a następnie sprawdź, czy pozostałe zmienne są wyznaczone jednoznacznie (czy nie mogą przyjąć jednocześnie 0 i 1 w poprawnych modelach).',
      legend,
    };
  }

  const cat = question.category;

  if (cat.includes('Składnia')) {
    return {
      text: 'Sprawdź arność każdego spójnika: dwuargumentowe (∧, ∨, →, ↔) muszą mieć dokładnie dwa argumenty po lewej i prawej, a negacja ¬ dokładnie jeden po prawej (bez brakujących lub zbędnych nawiasów).',
    };
  }

  if (cat.includes('Semantyka') || cat.includes('Klasyfikacja')) {
    return {
      text: 'Aby sprawdzić, czy formuła jest tautologią, spróbuj metodą nie wprost wymusić wartość 0. Aby potwierdzić spełnialność, znajdź jedno wartościowanie dające 1. Pamiętaj: każda tautologia jest spełnialna.',
    };
  }

  if (cat.includes('Wartościowanie')) {
    return {
      text: 'Implikacja A → B przyjmuje wartość 0 wyłącznie wtedy, gdy A = 1 oraz B = 0. Zacznij od wyzerowania głównego następnika, żeby szybko zawęzić kandydatów.',
    };
  }

  if (cat.includes('Notacja polska')) {
    return {
      text: 'Wyznacz spójnik główny (najniższy priorytet: ↔, →, ∨, ∧, ¬) i buduj lub odczytuj drzewo w kolejności: korzeń → lewe poddrzewo → prawe poddrzewo. Negacja ¬ pobiera 1 argument, pozostałe spójniki po 2.',
    };
  }

  if (cat.includes('Postacie normalne')) {
    return {
      text: 'Usuń implikacje wzorem (A → B) ≡ (¬A ∨ B), wprowadź negacje do nawiasów prawami de Morgana, a pojedynczy literał możesz w razie potrzeby zapisać z idempotencji jako (l ∧ l).',
    };
  }

  if (cat.includes('Boole')) {
    return {
      text: 'Upraszczaj wyrażenia prawami algebry Boole’a (de Morgana, pochłanianie, rozdzielność, idempotencja x² = x), a podejrzane wzory szybko testuj podstawiając wartości z B = {0, 1}.',
    };
  }

  if (
    cat.includes('Własności relacji') ||
    cat.includes('Porządek') ||
    cat.includes('Porządki')
  ) {
    return {
      text: 'Sprawdzaj każdą własność osobno z definicji (zwrotność, symetria, antysymetria, asymetria, przechodniość, spójność) — fałszywe własności najłatwiej obalić prostym kontrprzykładem z dziedziny.',
    };
  }

  if (cat.includes('Działania na zbiorach') || cat.includes('Rachunek zbiorów')) {
    return {
      text: 'Błędne równości zbiorów najszybciej obalisz na prostych zbiorach {1} i ∅. Podejrzane o prawdziwość sprawdź, zamieniając ∩ na ∧, ∪ na ∨ oraz różnicę A \\ B na a ∧ ¬b.',
    };
  }

  if (cat.includes('Kwantyfikatory')) {
    return {
      text: 'Pamiętaj: ℕ = {1, 2, …} (bez zera!), natomiast 0 ∈ ℤ. Kolejność kwantyfikatorów decyduje o tym, od których zmiennych może zależeć element dobierany pod ∃.',
    };
  }

  return {
    text: 'Rozpisz treść zadania na prostsze warunki z definicji i zweryfikuj każdy z wariantów osobnym sprawdzeniem lub kontrprzykładem.',
  };
}
