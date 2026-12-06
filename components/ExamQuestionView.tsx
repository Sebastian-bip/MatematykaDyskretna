'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Lightbulb,
  X,
  XCircle,
} from 'lucide-react';
import { getExamHint, splitReportSentences } from '@/lib/exam-hints';
import { ExamQuestion, ReportBreakdownItem } from '@/lib/types';
import { scoreExamQuestion } from '@/lib/logic-engine';
import StepByStepViewer from './StepByStepViewer';

interface ExamQuestionViewProps {
  setLabel: string;
  question: ExamQuestion;
  isCompleted: boolean;
  onToggleCompleted: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  examMode: boolean;
  selectedAnswers: ('A' | 'B' | 'C' | 'D')[];
  isCheckedInExamMode: boolean;
  onToggleAnswer: (letter: 'A' | 'B' | 'C' | 'D') => void;
  onCheckAnswer: () => void;
  onResetAnswer: () => void;
}

export default function ExamQuestionView({
  setLabel,
  question,
  isCompleted,
  onToggleCompleted,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  examMode,
  selectedAnswers,
  isCheckedInExamMode,
  onToggleAnswer,
  onCheckAnswer,
  onResetAnswer,
}: ExamQuestionViewProps) {
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [hintOpen, setHintOpen] = useState(false);

  useEffect(() => {
    if (!photoModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPhotoModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [photoModalOpen]);

  const showSolution = !examMode || isCheckedInExamMode;
  const scoreResult = scoreExamQuestion(selectedAnswers, question.correctLetters);
  const examHint = getExamHint(question);
  const reportItems: ReportBreakdownItem[] = question.reportBreakdown?.items
    ?? (question.reportQuote
      ? splitReportSentences(question.reportQuote).map((sentence) => ({
          sentence,
          formula: '',
        }))
      : []);

  return (
    <div className="space-y-5">
      {/* Main Task Card */}
      <section className="rounded-2xl border border-[#e4dccb] dark:border-[#2B333E] bg-[#fffdf7] dark:bg-[#161B22] p-4 sm:p-7">
        {/* Top Metadata & Navigation Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#6b6256] dark:text-[#94A3B8]">
            <span className="font-semibold text-[#1D4ED8] dark:text-[#60A5FA]">
              {setLabel.replace(/\s*\([^)]*\)/, '')}
            </span>
            <span aria-hidden="true">·</span>
            <span>Zad. {question.number}</span>
            <span aria-hidden="true">·</span>
            <span>{question.category}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleCompleted}
              aria-pressed={isCompleted}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] sm:min-h-0 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 touch-manipulation ${
                isCompleted
                  ? 'border-[#059669] bg-[#ebf7f0] text-[#065F46] dark:border-[#10B981] dark:bg-[#064E3B]/40 dark:text-[#A7F3D0]'
                  : 'border-[#d6ccb8] dark:border-[#2F3946] text-[#44403c] dark:text-[#CBD5E1] hover:bg-[#efe7d6] dark:hover:bg-[#1E2631]'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isCompleted ? 'Zrobione' : 'Oznacz jako zrobione'}
            </button>

            <button
              type="button"
              onClick={onPrev}
              disabled={!hasPrev}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] sm:min-h-0 text-xs font-medium rounded-lg border border-[#d6ccb8] dark:border-[#2F3946] text-[#44403c] dark:text-[#CBD5E1] hover:bg-[#efe7d6] dark:hover:bg-[#1E2631] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 touch-manipulation"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              Poprzednie
            </button>

            <button
              type="button"
              onClick={onNext}
              disabled={!hasNext}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[36px] sm:min-h-0 text-xs font-medium rounded-lg border border-[#d6ccb8] dark:border-[#2F3946] text-[#44403c] dark:text-[#CBD5E1] hover:bg-[#efe7d6] dark:hover:bg-[#1E2631] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 touch-manipulation"
            >
              Następne
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1c1917] dark:text-[#F8FAFC] text-balance">
          Zadanie {question.number}. {question.title}
        </h1>

        {/* Prompt Inset Box */}
        <div className="mt-4 rounded-xl border border-[#e4dccb] dark:border-[#262F3B] bg-[#f7f1e3] dark:bg-[#12171F] p-3.5 sm:p-5">
          {question.reportQuote && (
            <div className="mb-3.5 rounded-xl border border-[#e4dccb] dark:border-[#2A3341] border-l-4 border-l-[#1D4ED8] dark:border-l-[#60A5FA] bg-[#fffdf7] dark:bg-[#0F1419] p-3.5 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="text-[11px] sm:text-xs font-semibold tracking-wide text-[#575046] dark:text-[#94A3B8]">
                  Fragment raportu policji (każde zdanie jest prawdziwe):
                </span>
                {showSolution && question.reportBreakdown && (
                  <span className="inline-flex items-center rounded-md bg-[#eef4fb] dark:bg-[#1E3A8A]/40 px-2 py-0.5 text-[11px] font-semibold text-[#1D4ED8] dark:text-[#93C5FD]">
                    Rozbicie na logikę
                  </span>
                )}
              </div>

              {showSolution && question.reportBreakdown && (
                <div className="mb-3 flex flex-wrap items-center gap-1.5 rounded-lg border border-[#ede6d7] dark:border-[#242C37] bg-[#f7f1e3]/75 dark:bg-[#141A22] px-2.5 py-2">
                  <span className="text-[11px] font-semibold text-[#575046] dark:text-[#94A3B8] mr-1">
                    Oznaczenia:
                  </span>
                  {question.reportBreakdown.legend.map((entry) => (
                    <span
                      key={entry.symbol}
                      className="inline-flex items-center gap-1 rounded-md border border-[#e4dccb] dark:border-[#2A3341] bg-[#fffdf7] dark:bg-[#0F1419] px-2 py-0.5 text-[11px] text-[#292524] dark:text-[#E2E8F0]"
                    >
                      <strong className="font-mono text-[#1D4ED8] dark:text-[#60A5FA]">
                        {entry.symbol}
                      </strong>
                      <span>= {entry.meaning}</span>
                    </span>
                  ))}
                </div>
              )}

              <ol className="space-y-2.5">
                {reportItems.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-3 border-b last:border-b-0 border-[#efe8da] dark:border-[#1E2631] pb-2.5 last:pb-0"
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-[#eef4fb] dark:bg-[#1E3A8A]/40 text-[#1D4ED8] dark:text-[#93C5FD] font-mono text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[14.5px] sm:text-[15px] leading-relaxed text-[#1c1917] dark:text-[#F1F5F9]">
                          {item.sentence}
                        </p>
                        {showSolution && item.note && (
                          <p className="mt-0.5 text-[11px] text-[#6b6256] dark:text-[#94A3B8]">
                            {item.note}
                          </p>
                        )}
                      </div>
                    </div>

                    {showSolution && item.formula && (
                      <code className="ml-7 sm:ml-0 self-start sm:self-center shrink-0 rounded-md border border-[#d6ccb8] dark:border-[#2F3946] bg-[#f7f1e3] dark:bg-[#161B22] px-2.5 py-1 font-mono text-xs font-semibold text-[#1D4ED8] dark:text-[#93C5FD] whitespace-nowrap">
                        ({idx + 1}) {item.formula}
                      </code>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          )}

          <p className="text-sm sm:text-base leading-relaxed text-[#1c1917] dark:text-[#E2E8F0]">
            {question.prompt}
          </p>

          {question.formula && (
            <div className="mt-3 rounded-lg border border-[#e4dccb] dark:border-[#2A3341] bg-[#fffdf7] dark:bg-[#0F1419] px-4 py-3 font-mono text-sm sm:text-base font-medium text-[#1c1917] dark:text-[#F8FAFC] overflow-x-auto">
              <span className="inline-block min-w-full text-center whitespace-nowrap">
                {question.formula}
              </span>
            </div>
          )}
        </div>

        {/* Answer Options A–D */}
        <div className="mt-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="text-xs font-medium text-[#6b6256] dark:text-[#94A3B8]">
              {examMode
                ? 'Tryb sprawdzianu — zaznacz 1 lub 2 odpowiedzi (+1 pkt poprawna, −1 pkt błędna, 0 pkt brak):'
                : 'Warianty odpowiedzi z arkusza:'}
            </span>

            {examMode && !isCheckedInExamMode && (
              <button
                type="button"
                onClick={() => setHintOpen((prev) => !prev)}
                aria-expanded={hintOpen}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 touch-manipulation ${
                  hintOpen
                    ? 'border-[#D97706] bg-[#FEF3C7] text-[#92400E] dark:border-[#F59E0B]/60 dark:bg-[#78350F]/35 dark:text-[#FCD34D]'
                    : 'border-[#e4dccb] dark:border-[#2F3946] bg-[#fffdf7] dark:bg-[#12171F] text-[#575046] dark:text-[#CBD5E1] hover:border-[#D97706] hover:bg-[#fef7e6] dark:hover:border-[#F59E0B]/60 dark:hover:bg-[#1E2631]'
                }`}
              >
                <Lightbulb className="w-3.5 h-3.5 text-[#D97706] dark:text-[#FBBF24]" />
                {hintOpen ? 'Ukryj wskazówkę' : 'Wskazówka'}
              </button>
            )}
          </div>

          {examMode && !isCheckedInExamMode && hintOpen && (
            <div className="mb-3 rounded-xl border border-[#FCD34D] dark:border-[#92400E]/70 bg-[#FFFBEB] dark:bg-[#451A03]/30 px-3.5 py-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#92400E] dark:text-[#FCD34D]">
                <Lightbulb className="w-3.5 h-3.5 shrink-0" />
                Wskazówka (bez zdradzania odpowiedzi)
              </div>

              {examHint.legend && (
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  {examHint.legend.map((entry) => (
                    <span
                      key={entry.symbol}
                      className="inline-flex items-center gap-1 rounded-md border border-[#FDE68A] dark:border-[#92400E]/60 bg-[#fffdf7] dark:bg-[#1C1917]/60 px-2 py-0.5 text-[11px] text-[#78350F] dark:text-[#FDE68A]"
                    >
                      <strong className="font-mono">{entry.symbol}</strong>
                      <span>= {entry.meaning}</span>
                    </span>
                  ))}
                </div>
              )}

              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#78350F] dark:text-[#FEF3C7]">
                {examHint.text}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {question.options.map((opt) => {
              const isCorrect = question.correctLetters.includes(opt.letter);
              const isSelected = selectedAnswers.includes(opt.letter);

              let cardClass =
                'border-[#e4dccb] dark:border-[#2B3442] bg-[#fffdf7] dark:bg-[#131922] text-[#1c1917] dark:text-[#E2E8F0]';

              if (!examMode) {
                if (isCorrect) {
                  cardClass =
                    'border-[#10B981] bg-[#ebf7f0] dark:border-[#059669] dark:bg-[#064E3B]/35 text-[#065F46] dark:text-[#A7F3D0]';
                }
              } else if (isCheckedInExamMode) {
                if (isCorrect && isSelected) {
                  cardClass =
                    'border-[#10B981] bg-[#ebf7f0] dark:border-[#059669] dark:bg-[#064E3B]/35 text-[#065F46] dark:text-[#A7F3D0]';
                } else if (isCorrect && !isSelected) {
                  cardClass =
                    'border-[#10B981] border-dashed bg-[#ebf7f0]/60 dark:border-[#059669] dark:bg-[#064E3B]/20 text-[#065F46] dark:text-[#A7F3D0]';
                } else if (!isCorrect && isSelected) {
                  cardClass =
                    'border-[#DC2626] bg-[#FEF2F2] dark:border-[#EF4444] dark:bg-[#7F1D1D]/35 text-[#991B1B] dark:text-[#FCA5A5]';
                }
              } else if (isSelected) {
                cardClass =
                  'border-[#1D4ED8] bg-[#eef4fb] dark:border-[#3B82F6] dark:bg-[#1E3A8A]/35 text-[#1E3A8A] dark:text-[#BFDBFE]';
              }

              const interactive = examMode && !isCheckedInExamMode;

              return (
                <button
                  key={opt.letter}
                  type="button"
                  disabled={!interactive}
                  onClick={() => interactive && onToggleAnswer(opt.letter)}
                  aria-pressed={examMode ? isSelected : undefined}
                  className={`flex items-start justify-between gap-3 rounded-xl border px-3.5 py-3.5 sm:px-4 sm:py-3 text-left transition-colors touch-manipulation active:scale-[0.99] ${cardClass} ${
                    interactive
                      ? 'cursor-pointer hover:border-[#1D4ED8] dark:hover:border-[#60A5FA]'
                      : 'cursor-default'
                  }`}
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span className="font-mono text-sm font-bold shrink-0">
                      {opt.letter}.
                    </span>
                    <span
                      className={`text-sm leading-snug break-words ${
                        opt.isMath ? 'font-mono' : ''
                      }`}
                    >
                      {opt.text}
                    </span>
                  </div>

                  <span className="shrink-0 mt-0.5">
                    {!examMode && isCorrect && (
                      <CheckCircle2
                        className="w-4 h-4 text-[#059669] dark:text-[#34D399]"
                        aria-label="Poprawna odpowiedź"
                      />
                    )}
                    {examMode && !isCheckedInExamMode && isSelected && (
                      <Check className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA]" />
                    )}
                    {examMode && isCheckedInExamMode && isCorrect && (
                      <CheckCircle2
                        className="w-4 h-4 text-[#059669] dark:text-[#34D399]"
                        aria-label="Poprawna odpowiedź"
                      />
                    )}
                    {examMode && isCheckedInExamMode && !isCorrect && isSelected && (
                      <XCircle
                        className="w-4 h-4 text-[#DC2626] dark:text-[#F87171]"
                        aria-label="Błędna odpowiedź"
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Action Row: Correct Answer / Exam Check + Original Exam Photo Button */}
        <div className="mt-5 pt-4 border-t border-[#ede6d7] dark:border-[#242C37] flex flex-col items-stretch sm:flex-row sm:items-center sm:justify-between gap-3">
          {!examMode ? (
            <div className="text-sm text-[#44403c] dark:text-[#CBD5E1]">
              Poprawna odpowiedź:{' '}
              <span className="font-mono font-bold text-[#059669] dark:text-[#34D399]">
                {question.correctLetters.join(', ')}
              </span>
              <span className="text-xs text-[#6b6256] dark:text-[#94A3B8] ml-2">
                (
                {question.correctLetters.length === 1
                  ? '1 poprawna'
                  : `${question.correctLetters.length} poprawne`}
                )
              </span>
            </div>
          ) : !isCheckedInExamMode ? (
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5">
              <button
                type="button"
                onClick={onCheckAnswer}
                className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2.5 sm:py-2 text-xs sm:text-sm font-medium rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white transition-colors whitespace-nowrap shrink-0 touch-manipulation"
              >
                Sprawdź odpowiedź
              </button>
              <span className="text-xs text-[#6b6256] dark:text-[#94A3B8]">
                {selectedAnswers.length === 0
                  ? 'Zostawienie pustej kratki daje 0 pkt (brak punktów ujemnych)'
                  : `Zaznaczono: ${selectedAnswers.join(', ')}`}
              </span>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`text-sm font-semibold tabular-nums ${
                  scoreResult.points > 0
                    ? 'text-[#059669] dark:text-[#34D399]'
                    : scoreResult.points < 0
                    ? 'text-[#DC2626] dark:text-[#F87171]'
                    : 'text-[#6b6256] dark:text-[#94A3B8]'
                }`}
              >
                Wynik za zadanie: {scoreResult.points > 0 ? `+${scoreResult.points}` : scoreResult.points} pkt
              </span>
              <span className="text-xs text-[#6b6256] dark:text-[#94A3B8]">
                Poprawne: <strong className="font-mono">{question.correctLetters.join(', ')}</strong>
              </span>
              <button
                type="button"
                onClick={onResetAnswer}
                className="text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline whitespace-nowrap shrink-0"
              >
                Spróbuj ponownie
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setPhotoModalOpen(true)}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 text-xs font-medium rounded-lg border border-[#d6ccb8] dark:border-[#2F3946] text-[#1D4ED8] dark:text-[#60A5FA] hover:bg-[#efe7d6] dark:hover:bg-[#1E2631] transition-colors whitespace-nowrap shrink-0 touch-manipulation"
          >
            <ImageIcon className="w-3.5 h-3.5" />
            Pokaż zdjęcie arkusza
          </button>
        </div>
      </section>

      {/* "Co jest czym w tym zadaniu?" Glossary Card (matching reference site!) */}
      {showSolution ? (
        <>
          <section className="rounded-2xl border border-[#e4dccb] dark:border-[#2B333E] bg-[#fffdf7] dark:bg-[#161B22] p-5 sm:p-6">
            <h2 className="flex items-center gap-2 text-base sm:text-lg font-semibold text-[#1c1917] dark:text-[#F1F5F9] mb-4">
              <BookOpen className="w-4 h-4 text-[#1D4ED8] dark:text-[#60A5FA] shrink-0" />
              Co jest czym w tym zadaniu?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {question.glossary.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#e4dccb] dark:border-[#262F3B] bg-[#f7f1e3] dark:bg-[#12171F] p-4"
                >
                  <div className="text-sm font-semibold text-[#1c1917] dark:text-[#F1F5F9]">
                    {item.term}
                  </div>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#44403c] dark:text-[#CBD5E1]">
                    {item.definition}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Step-by-Step Solution Card (keyed by question.id so it ALWAYS opens at Step 1!) */}
          <StepByStepViewer
            key={question.id}
            steps={question.steps}
            finalSummary={question.finalSummary}
          />
        </>
      ) : (
        <section className="rounded-2xl border border-dashed border-[#d6ccb8] dark:border-[#2F3946] bg-[#f7f1e3] dark:bg-[#131921] p-6 text-center">
          <p className="text-sm font-medium text-[#44403c] dark:text-[#CBD5E1]">
            Tryb sprawdzianu jest aktywny — słowniczek i rozwiązanie krok po kroku są ukryte.
          </p>
          <p className="text-xs text-[#6b6256] dark:text-[#94A3B8] mt-1">
            Zaznacz swoje odpowiedzi powyżej i kliknij „Sprawdź odpowiedź”, aby odblokować pełny zapis krok po kroku.
          </p>
        </section>
      )}

      {/* Original Exam Sheet Lightbox Modal */}
      {photoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={question.photoLabel}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-2 sm:p-4"
          onClick={() => setPhotoModalOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[92dvh] flex flex-col rounded-2xl border border-[#e4dccb] dark:border-[#2B333E] bg-[#fffdf7] dark:bg-[#161B22] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#ede6d7] dark:border-[#242C37]">
              <div className="text-sm font-semibold text-[#1c1917] dark:text-[#F1F5F9] truncate">
                {question.photoLabel}
              </div>
              <button
                type="button"
                onClick={() => setPhotoModalOpen(false)}
                aria-label="Zamknij podgląd zdjęcia arkusza"
                className="p-2 rounded-lg text-[#6b6256] hover:text-[#1c1917] dark:text-[#94A3B8] dark:hover:text-white hover:bg-[#efe7d6] dark:hover:bg-[#1E2631] transition-colors touch-manipulation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-auto p-4 bg-[#f5efe2] dark:bg-[#0F1419] flex justify-center">
              <Image
                src={question.photoSrc}
                alt={question.photoLabel}
                width={1200}
                height={1600}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto h-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
