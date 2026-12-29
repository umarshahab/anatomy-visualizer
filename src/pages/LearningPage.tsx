import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { LEARNING_MODULES, QUIZ_QUESTIONS } from '../data/learning.data';
import { getOrganBySlug } from '../data/organs.data';
import { useLearningStore } from '../stores/learningStore';
import { PageHeader } from '../components/layout/PageHeader';
import {
  IconArrowRight,
  IconCheck,
  IconClinicalBook,
  IconClockTimer,
  IconCross,
  IconQuizCheck,
  IconResetCycle,
  IconSpecimen3D,
} from '../components/icons/AnatomyIcons';

type QuizCategoryFilter = 'all' | 'identify' | 'function' | 'system';

const QUIZ_CATEGORIES: { id: QuizCategoryFilter; label: string }[] = [
  { id: 'all', label: 'Semua kategori (9 soal)' },
  { id: 'identify', label: 'Identifikasi organ' },
  { id: 'function', label: 'Fungsi organ' },
  { id: 'system', label: 'Sistem organ' },
];

const MODULE_FILTERS: { id: QuizCategoryFilter; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'identify', label: 'Struktur' },
  { id: 'function', label: 'Fungsi' },
  { id: 'system', label: 'Sistem' },
];

export function LearningPage() {
  const [activeTab, setActiveTab] = useState<'modules' | 'quiz'>('modules');
  const [moduleCategory, setModuleCategory] = useState<QuizCategoryFilter>('all');
  const [selectedModuleId, setSelectedModuleId] = useState<string>(LEARNING_MODULES[0].id);

  // Quiz state
  const [quizCategory, setQuizCategory] = useState<QuizCategoryFilter>('all');
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const completedModuleIds = useLearningStore((s) => s.completedModuleIds);
  const quizAttempts = useLearningStore((s) => s.quizAttempts);
  const toggleModuleComplete = useLearningStore((s) => s.toggleModuleComplete);
  const recordQuizAttempt = useLearningStore((s) => s.recordQuizAttempt);
  const resetProgress = useLearningStore((s) => s.resetProgress);

  const filteredModules = useMemo(() => {
    if (moduleCategory === 'all') return LEARNING_MODULES;
    return LEARNING_MODULES.filter((m) => m.category === moduleCategory);
  }, [moduleCategory]);

  const activeModule =
    LEARNING_MODULES.find((m) => m.id === selectedModuleId) ??
    filteredModules[0] ??
    LEARNING_MODULES[0];

  const activeQuestions = useMemo(() => {
    if (quizCategory === 'all') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.category === quizCategory);
  }, [quizCategory]);

  const currentQuestion = activeQuestions[currentQuestionIdx];

  const bestQuizPercentage =
    quizAttempts.length > 0 ? Math.max(...quizAttempts.map((a) => a.percentage)) : null;

  const completedPercent = Math.round(
    (completedModuleIds.length / LEARNING_MODULES.length) * 100
  );

  const startFreshQuiz = (cat: QuizCategoryFilter) => {
    setQuizCategory(cat);
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setIsAnswerChecked(false);
    setScore(0);
    setQuizCompleted(false);
  };

  const handleCheckAnswer = () => {
    if (selectedOption === null || !currentQuestion) return;
    if (selectedOption === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
    setIsAnswerChecked(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIdx + 1 < activeQuestions.length) {
      setCurrentQuestionIdx((idx) => idx + 1);
      setSelectedOption(null);
      setIsAnswerChecked(false);
    } else {
      const total = activeQuestions.length;
      const percentage = Math.round((score / total) * 100);
      const catLabel =
        QUIZ_CATEGORIES.find((c) => c.id === quizCategory)?.label ?? 'Kuis Anatomi';
      recordQuizAttempt({
        category: quizCategory,
        categoryLabel: catLabel,
        score,
        total,
        percentage,
      });
      setQuizCompleted(true);
    }
  };

  return (
    <div className="wrap py-6 lg:py-7">
      <PageHeader
        eyebrow="Edukasi dan evaluasi"
        title="Belajar dan kuis anatomi"
        lead="Baca modul fisiologi secara berurutan, tandai progres di perangkat lokal Anda, dan uji pemahaman lewat soal pilihan ganda dengan pembahasan."
        aside={
          (completedModuleIds.length > 0 || quizAttempts.length > 0) && (
            <button type="button" onClick={resetProgress} className="btn btn-outline btn-sm">
              <IconResetCycle className="h-3.5 w-3.5" />
              Reset progres lokal
            </button>
          )
        }
      >
        {/* Quiet hairline-divided summary strip */}
        <div className="mt-5 grid gap-5 border-t border-line pt-5 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-line">
          <div className="sm:pr-6">
            <p className="text-xs text-muted">Modul selesai</p>
            <p className="mt-1 font-serif text-2xl font-medium text-ink tabular-nums">
              {completedModuleIds.length} / {LEARNING_MODULES.length}
            </p>
            <div
              role="progressbar"
              aria-label="Progres modul selesai"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={completedPercent}
              className="mt-2.5 h-[2px] w-full bg-line"
            >
              <div
                className="h-full bg-primary transition-[width]"
                style={{ width: `${completedPercent}%` }}
              />
            </div>
          </div>

          <div className="sm:px-6">
            <p className="text-xs text-muted">Skor kuis terbaik</p>
            <p className="mt-1 font-serif text-2xl font-medium text-ink tabular-nums">
              {bestQuizPercentage !== null ? `${bestQuizPercentage}%` : 'Belum ada'}
            </p>
            <p className="mt-1 text-xs text-muted">Dari evaluasi pilihan ganda lokal</p>
          </div>

          <div className="sm:pl-6">
            <p className="text-xs text-muted">Riwayat percobaan</p>
            <p className="mt-1 font-serif text-2xl font-medium text-ink tabular-nums">
              {quizAttempts.length} sesi
            </p>
            <p className="mt-1 text-xs text-muted">Tersimpan otomatis di peramban ini</p>
          </div>
        </div>

        {/* Underline mode tabs */}
        <div
          role="tablist"
          aria-label="Mode belajar"
          className="mt-5 -mb-7 flex gap-6"
        >
          <button
            type="button"
            role="tab"
            id="tab-materi"
            aria-selected={activeTab === 'modules'}
            aria-controls="panel-materi"
            onClick={() => setActiveTab('modules')}
            className={`inline-flex items-center gap-2 border-b-2 pb-3 text-[13px] transition-colors ${
              activeTab === 'modules'
                ? 'border-primary font-semibold text-ink'
                : 'border-transparent font-medium text-muted hover:text-ink'
            }`}
          >
            <IconClinicalBook className="h-4 w-4" />
            Materi pembelajaran
          </button>
          <button
            type="button"
            role="tab"
            id="tab-kuis"
            aria-selected={activeTab === 'quiz'}
            aria-controls="panel-kuis"
            onClick={() => setActiveTab('quiz')}
            className={`inline-flex items-center gap-2 border-b-2 pb-3 text-[13px] transition-colors ${
              activeTab === 'quiz'
                ? 'border-primary font-semibold text-ink'
                : 'border-transparent font-medium text-muted hover:text-ink'
            }`}
          >
            <IconQuizCheck className="h-4 w-4" />
            Kuis evaluasi anatomi
          </button>
        </div>
      </PageHeader>

      {/* TAB 1: LEARNING MODULES */}
      {activeTab === 'modules' && (
        <div
          role="tabpanel"
          id="panel-materi"
          aria-labelledby="tab-materi"
          className="mt-8 grid gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-4 xl:col-span-3">
            <div role="group" aria-label="Filter kategori modul" className="mb-4 flex flex-wrap gap-1.5">
              {MODULE_FILTERS.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setModuleCategory(cat.id)}
                  aria-pressed={moduleCategory === cat.id}
                  className={`border px-2.5 py-1 text-xs font-medium transition-colors ${
                    moduleCategory === cat.id
                      ? 'border-ink bg-ink text-white'
                      : 'border-line bg-surface text-muted hover:border-ink hover:text-ink'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="divide-y divide-line border-t border-b border-line bg-surface">
              {filteredModules.map((mod) => {
                const isSelected = activeModule.id === mod.id;
                const isDone = completedModuleIds.includes(mod.id);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setSelectedModuleId(mod.id)}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`w-full border-l-2 p-4 text-left transition-colors ${
                      isSelected
                        ? 'border-l-primary bg-primary-wash/55'
                        : 'border-l-transparent hover:bg-tile'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-medium text-primary">{mod.categoryLabel}</span>
                      {isDone && (
                        <span className="inline-flex items-center gap-1 font-medium text-ok">
                          <IconCheck className="h-3.5 w-3.5" />
                          Selesai
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 text-sm font-semibold text-ink">{mod.title}</h3>
                    <div className="mt-2 flex items-center gap-3 text-[11px] text-muted tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <IconClockTimer className="h-3.5 w-3.5" />
                        {mod.estimatedMinutes} menit
                      </span>
                      <span>Tingkat {mod.level}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <article className="border border-line bg-surface p-7 sm:p-10 lg:col-span-8 xl:col-span-9">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
              <div>
                <p className="text-xs font-medium text-primary">
                  {activeModule.categoryLabel}, tingkat {activeModule.level}
                </p>
                <h2 className="editorial-title mt-1.5 text-2xl font-medium text-ink sm:text-3xl">
                  {activeModule.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => toggleModuleComplete(activeModule.id)}
                aria-pressed={completedModuleIds.includes(activeModule.id)}
                className={`btn btn-sm ${
                  completedModuleIds.includes(activeModule.id)
                    ? 'bg-ok text-white hover:bg-ok-deep'
                    : 'btn-outline'
                }`}
              >
                <IconCheck className="h-4 w-4" />
                {completedModuleIds.includes(activeModule.id)
                  ? 'Selesai dipelajari'
                  : 'Tandai selesai'}
              </button>
            </div>

            <p className="mt-5 max-w-[68ch] text-[15px] leading-relaxed text-muted">
              {activeModule.summary}
            </p>

            <div className="mt-6 border-l-2 border-primary bg-tile px-5 py-4">
              <h3 className="text-xs font-semibold text-ink">Poin kunci</h3>
              <ul className="mt-2.5 space-y-2">
                {activeModule.keyPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-ink-soft">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-primary" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 max-w-[68ch] space-y-6">
              {activeModule.contentSections.map((sec, idx) => (
                <section key={idx}>
                  <h3 className="font-serif text-xl font-medium text-ink">{sec.heading}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">{sec.body}</p>
                </section>
              ))}
            </div>

            <div className="mt-8 border-t border-line pt-6">
              <p className="text-xs font-semibold text-ink">
                Tinjau langsung di Explorer 3D
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {activeModule.relatedOrganSlugs.map((slug) => {
                  const org = getOrganBySlug(slug);
                  if (!org) return null;
                  return (
                    <Link
                      key={slug}
                      to={`/explore?organ=${org.id}`}
                      className="btn btn-outline btn-sm"
                    >
                      <IconSpecimen3D className="h-3.5 w-3.5 text-primary" />
                      Lihat {org.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          </article>
        </div>
      )}

      {/* TAB 2: INTERACTIVE QUIZ ENGINE */}
      {activeTab === 'quiz' && (
        <div
          role="tabpanel"
          id="panel-kuis"
          aria-labelledby="tab-kuis"
          className="mt-6 grid gap-8 lg:grid-cols-12"
        >
          <div className="space-y-6 lg:col-span-4 xl:col-span-3">
            <div>
              <h2 className="mb-2.5 font-sans text-xs font-semibold text-ink">
                Kategori soal
              </h2>
              <div className="divide-y divide-line border-t border-b border-line bg-surface">
                {QUIZ_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => startFreshQuiz(cat.id)}
                    aria-pressed={quizCategory === cat.id}
                    className={`flex w-full items-center justify-between border-l-2 px-4 py-3 text-left text-[13px] transition-colors ${
                      quizCategory === cat.id
                        ? 'border-l-primary bg-primary-wash/55 font-semibold text-ink'
                        : 'border-l-transparent font-medium text-ink-soft hover:bg-tile'
                    }`}
                  >
                    <span>{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {quizAttempts.length > 0 && (
              <div>
                <h3 className="mb-2.5 text-xs font-semibold text-ink">Riwayat skor</h3>
                <div className="divide-y divide-line border-t border-b border-line bg-surface">
                  {quizAttempts.slice(0, 4).map((att) => (
                    <div
                      key={att.id}
                      className="flex items-center justify-between px-4 py-2.5 text-xs"
                    >
                      <span className="truncate text-ink-soft">{att.categoryLabel}</span>
                      <span className="ml-2 shrink-0 font-semibold text-primary tabular-nums">
                        {att.score}/{att.total} ({att.percentage}%)
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-8 xl:col-span-9">
            <div className="border border-line bg-surface p-6">
              {quizCompleted ? (
                <div className="py-6">
                  <p className="text-xs font-medium text-ok">Evaluasi selesai</p>
                  <h2 className="editorial-title mt-1.5 text-3xl font-medium text-ink">
                    Skor akhir: {Math.round((score / activeQuestions.length) * 100)}%
                  </h2>
                  <p className="mt-2 text-sm text-muted tabular-nums">
                    Anda menjawab benar <strong className="text-ink">{score}</strong> dari{' '}
                    <strong className="text-ink">{activeQuestions.length}</strong> soal.
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => startFreshQuiz(quizCategory)}
                      className="btn btn-primary"
                    >
                      <IconResetCycle className="h-4 w-4" />
                      Ulangi kuis ini
                    </button>
                    <Link to="/explore" className="btn btn-outline">
                      <IconSpecimen3D className="h-4 w-4 text-primary" />
                      Tinjau di Explorer 3D
                    </Link>
                  </div>
                </div>
              ) : (
                currentQuestion && (
                  <div>
                    <div className="flex items-baseline justify-between gap-2 border-b border-line pb-4">
                      <span className="text-xs font-medium text-primary">
                        {currentQuestion.categoryLabel}
                      </span>
                      <span className="text-xs font-medium text-muted tabular-nums">
                        Soal {currentQuestionIdx + 1} dari {activeQuestions.length}
                      </span>
                    </div>

                    <h2 className="mt-6 max-w-[60ch] font-serif text-2xl leading-snug font-medium text-ink">
                      {currentQuestion.question}
                    </h2>

                    {currentQuestion.anatomicalHint && (
                      <p className="latin mt-2 text-sm text-muted">
                        Petunjuk anatomis: {currentQuestion.anatomicalHint}
                      </p>
                    )}

                    <div className="mt-6 divide-y divide-line border-t border-b border-line">
                      {currentQuestion.options.map((opt, idx) => {
                        const isSelected = selectedOption === idx;
                        const isCorrect = idx === currentQuestion.correctIndex;

                        let styleClass =
                          'border-l-transparent bg-surface text-ink hover:bg-tile';
                        if (isAnswerChecked) {
                          if (isCorrect) {
                            styleClass = 'border-l-ok bg-ok-wash text-ink';
                          } else if (isSelected) {
                            styleClass = 'border-l-bad bg-bad-wash text-ink';
                          } else {
                            styleClass = 'border-l-transparent bg-surface text-muted';
                          }
                        } else if (isSelected) {
                          styleClass = 'border-l-primary bg-primary-wash/60 text-ink';
                        }

                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={isAnswerChecked}
                            onClick={() => setSelectedOption(idx)}
                            aria-pressed={isSelected}
                            className={`flex w-full items-center justify-between border-l-2 px-4 py-3.5 text-left text-sm transition-colors disabled:cursor-default ${styleClass}`}
                          >
                            <span className={isSelected ? 'font-semibold' : 'font-normal'}>
                              {opt}
                            </span>
                            {isAnswerChecked && isCorrect && (
                              <IconCheck className="h-4 w-4 shrink-0 text-ok" />
                            )}
                            {isAnswerChecked && isSelected && !isCorrect && (
                              <IconCross className="h-4 w-4 shrink-0 text-bad" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <div aria-live="polite">
                      {isAnswerChecked && (
                        <div className="mt-6 border-l-2 border-primary bg-tile px-5 py-4">
                          <p className="text-xs font-semibold text-ink">Pembahasan</p>
                          <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">
                            {currentQuestion.explanation}
                          </p>
                          {currentQuestion.relatedOrganSlug && (
                            <Link
                              to={`/organs/${currentQuestion.relatedOrganSlug}`}
                              className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                            >
                              Buka catatan organ terkait
                              <IconArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                      <span className="text-xs font-medium text-muted tabular-nums">
                        Skor sementara: {score} benar
                      </span>

                      {!isAnswerChecked ? (
                        <button
                          type="button"
                          disabled={selectedOption === null}
                          onClick={handleCheckAnswer}
                          className="btn btn-primary btn-sm px-5"
                        >
                          Periksa jawaban
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleNextQuestion}
                          className="btn btn-primary btn-sm px-5"
                        >
                          {currentQuestionIdx + 1 < activeQuestions.length
                            ? 'Soal berikutnya'
                            : 'Lihat skor akhir'}
                          <IconArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
