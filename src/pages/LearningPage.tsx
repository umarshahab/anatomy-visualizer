import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { LEARNING_MODULES, QUIZ_QUESTIONS } from '../data/learning.data';
import { getOrganBySlug } from '../data/organs.data';
import { useLearningStore } from '../stores/learningStore';
import { PageHeader } from '../components/layout/PageHeader';
import {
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
  { id: 'all', label: 'Semua Kategori (9 Soal)' },
  { id: 'identify', label: 'Identifikasi Organ' },
  { id: 'function', label: 'Fungsi Organ' },
  { id: 'system', label: 'Sistem Organ' },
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
    <div className="wrap py-6 lg:py-8">
      <PageHeader
        eyebrow="Pusat Edukasi & Evaluasi"
        title="Learning & Anatomy Quiz"
        lead="Pelajari modul fisiologi organ secara terstruktur dan uji pemahaman Anda melalui kuis identifikasi struktur, fungsi organ, serta hubungan sistem tubuh."
        aside={
          (completedModuleIds.length > 0 || quizAttempts.length > 0) && (
            <button type="button" onClick={resetProgress} className="btn btn-outline btn-sm">
              <IconResetCycle className="h-3.5 w-3.5" />
              Reset Progres Lokal
            </button>
          )
        }
      >
        {/* Dashboard Metrics */}
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="mini-tile p-4">
            <p className="text-xs font-semibold text-muted">Modul Materi Selesai</p>
            <p className="mt-1 font-mono text-2xl font-extrabold text-primary tabular-nums">
              {completedModuleIds.length} / {LEARNING_MODULES.length}
            </p>
            <div
              role="progressbar"
              aria-label="Progres modul selesai"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={completedPercent}
              className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-line"
            >
              <div
                className="h-full rounded-full bg-primary transition-[width]"
                style={{ width: `${completedPercent}%` }}
              />
            </div>
          </div>

          <div className="mini-tile p-4">
            <p className="text-xs font-semibold text-muted">Skor Kuis Terbaik</p>
            <p className="mt-1 font-mono text-2xl font-extrabold text-ink tabular-nums">
              {bestQuizPercentage !== null ? `${bestQuizPercentage}%` : 'Belum Ada'}
            </p>
            <p className="mt-1 text-[11px] text-muted">Berdasarkan evaluasi pilihan ganda lokal</p>
          </div>

          <div className="mini-tile p-4">
            <p className="text-xs font-semibold text-muted">Riwayat Percobaan Kuis</p>
            <p className="mt-1 font-mono text-2xl font-extrabold text-ink tabular-nums">
              {quizAttempts.length} Sesi
            </p>
            <p className="mt-1 text-[11px] text-muted">Tersimpan otomatis di perangkat Anda</p>
          </div>
        </div>

        {/* Mode Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Mode belajar"
          className="mt-5 inline-flex rounded-xl bg-tile p-1"
        >
          <button
            type="button"
            role="tab"
            id="tab-materi"
            aria-selected={activeTab === 'modules'}
            aria-controls="panel-materi"
            onClick={() => setActiveTab('modules')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-all ${
              activeTab === 'modules'
                ? 'bg-primary text-white shadow-2xs'
                : 'text-ink hover:bg-surface/70'
            }`}
          >
            <IconClinicalBook className="h-4 w-4" />
            Materi Pembelajaran
          </button>
          <button
            type="button"
            role="tab"
            id="tab-kuis"
            aria-selected={activeTab === 'quiz'}
            aria-controls="panel-kuis"
            onClick={() => setActiveTab('quiz')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-all ${
              activeTab === 'quiz'
                ? 'bg-primary text-white shadow-2xs'
                : 'text-ink hover:bg-surface/70'
            }`}
          >
            <IconQuizCheck className="h-4 w-4" />
            Kuis Evaluasi Anatomi
          </button>
        </div>
      </PageHeader>

      {/* TAB 1: LEARNING MODULES */}
      {activeTab === 'modules' && (
        <div
          role="tabpanel"
          id="panel-materi"
          aria-labelledby="tab-materi"
          className="mt-5 grid gap-5 lg:grid-cols-12"
        >
          <div className="space-y-3 lg:col-span-4 xl:col-span-3">
            <div role="group" aria-label="Filter kategori modul" className="flex flex-wrap gap-1.5">
              {MODULE_FILTERS.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setModuleCategory(cat.id)}
                  aria-pressed={moduleCategory === cat.id}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                    moduleCategory === cat.id
                      ? 'bg-primary text-white'
                      : 'border border-line bg-surface text-muted hover:text-ink'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="space-y-2.5">
              {filteredModules.map((mod) => {
                const isSelected = activeModule.id === mod.id;
                const isDone = completedModuleIds.includes(mod.id);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setSelectedModuleId(mod.id)}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`w-full rounded-2xl border p-4 text-left transition-colors ${
                      isSelected
                        ? 'border-primary bg-primary text-white shadow-xs'
                        : 'border-line bg-surface hover:border-primary/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-primary-wash text-primary'
                        }`}
                      >
                        {mod.categoryLabel}
                      </span>
                      {isDone && (
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-bold ${
                            isSelected ? 'text-white' : 'text-ok'
                          }`}
                        >
                          <IconCheck className="h-3.5 w-3.5" />
                          Selesai
                        </span>
                      )}
                    </div>
                    <h3
                      className={`mt-2 text-sm font-bold ${
                        isSelected ? 'text-white' : 'text-ink'
                      }`}
                    >
                      {mod.title}
                    </h3>
                    <div
                      className={`mt-2 flex items-center gap-3 text-[11px] ${
                        isSelected ? 'text-white/85' : 'text-muted'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1">
                        <IconClockTimer className="h-3.5 w-3.5" />
                        {mod.estimatedMinutes} menit
                      </span>
                      <span>Tingkat: {mod.level}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <article className="card-lg p-6 sm:p-8 lg:col-span-8 xl:col-span-9">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
              <div>
                <span className="text-xs font-bold text-primary">
                  {activeModule.categoryLabel} • Tingkat {activeModule.level}
                </span>
                <h2 className="mt-1 text-xl font-extrabold text-ink">{activeModule.title}</h2>
              </div>

              <button
                type="button"
                onClick={() => toggleModuleComplete(activeModule.id)}
                aria-pressed={completedModuleIds.includes(activeModule.id)}
                className={`btn btn-sm text-xs font-bold ${
                  completedModuleIds.includes(activeModule.id)
                    ? 'bg-ok text-white hover:bg-ok-deep'
                    : 'btn-soft'
                }`}
              >
                <IconCheck className="h-4 w-4" />
                {completedModuleIds.includes(activeModule.id)
                  ? 'Materi Selesai Dipelajari'
                  : 'Tandai Selesai'}
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted">{activeModule.summary}</p>

            <div className="mt-5 rounded-2xl border border-primary/20 bg-primary-wash/65 p-4">
              <h3 className="text-xs font-bold tracking-wide text-primary uppercase">
                Poin Kunci Pembelajaran
              </h3>
              <ul className="mt-2.5 space-y-2">
                {activeModule.keyPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-ink">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 space-y-5">
              {activeModule.contentSections.map((sec, idx) => (
                <section key={idx}>
                  <h3 className="text-sm font-bold text-ink">{sec.heading}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/85 sm:text-sm">
                    {sec.body}
                  </p>
                </section>
              ))}
            </div>

            <div className="mt-7 border-t border-line pt-5">
              <p className="text-xs font-bold text-ink uppercase">
                Praktikkan Langsung di 3D Explorer:
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {activeModule.relatedOrganSlugs.map((slug) => {
                  const org = getOrganBySlug(slug);
                  if (!org) return null;
                  return (
                    <Link
                      key={slug}
                      to={`/explore?organ=${org.id}`}
                      className="btn btn-soft btn-sm text-xs"
                    >
                      <IconSpecimen3D className="h-3.5 w-3.5" />
                      Lihat {org.name} (3D)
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
          className="mt-5 grid gap-5 lg:grid-cols-12"
        >
          <div className="space-y-4 lg:col-span-4 xl:col-span-3">
            <div className="card-lg p-5">
              <h2 className="text-xs font-bold tracking-wide text-ink uppercase">
                Pilih Kategori Kuis
              </h2>
              <div className="mt-3 space-y-2">
                {QUIZ_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => startFreshQuiz(cat.id)}
                    aria-pressed={quizCategory === cat.id}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                      quizCategory === cat.id
                        ? 'bg-primary text-white shadow-xs'
                        : 'bg-tile text-ink hover:bg-primary-wash'
                    }`}
                  >
                    <span>{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {quizAttempts.length > 0 && (
              <div className="card-lg p-5">
                <h3 className="text-xs font-bold tracking-wide text-ink uppercase">
                  Riwayat Skor Terakhir
                </h3>
                <div className="mt-3 space-y-2">
                  {quizAttempts.slice(0, 4).map((att) => (
                    <div
                      key={att.id}
                      className="mini-tile flex items-center justify-between px-3 py-2 text-xs"
                    >
                      <span className="truncate font-medium text-ink">{att.categoryLabel}</span>
                      <span className="ml-2 shrink-0 font-mono font-bold text-primary tabular-nums">
                        {att.score}/{att.total} ({att.percentage}%)
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-8 xl:col-span-9">
            <div className="card-lg p-6 sm:p-8">
              {quizCompleted ? (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-wash text-primary">
                    <IconQuizCheck className="h-8 w-8" />
                  </div>
                  <h2 className="mt-4 text-2xl font-extrabold text-ink">Evaluasi Kuis Selesai!</h2>
                  <p className="mt-2 text-sm text-muted">
                    Anda menjawab benar <strong className="text-ink">{score}</strong> dari{' '}
                    <strong className="text-ink">{activeQuestions.length}</strong> pertanyaan.
                  </p>

                  <div className="mx-auto mt-5 max-w-xs rounded-2xl border border-primary/20 bg-primary-wash/60 p-4">
                    <p className="text-xs font-semibold text-muted">Skor Akhir</p>
                    <p className="mt-1 font-mono text-4xl font-extrabold text-primary tabular-nums">
                      {Math.round((score / activeQuestions.length) * 100)}%
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => startFreshQuiz(quizCategory)}
                      className="btn btn-primary text-xs font-bold"
                    >
                      <IconResetCycle className="h-4 w-4" />
                      Ulangi Kuis Ini
                    </button>
                    <Link to="/explore" className="btn btn-outline text-xs font-bold">
                      <IconSpecimen3D className="h-4 w-4 text-primary" />
                      Tinjau di 3D Explorer
                    </Link>
                  </div>
                </div>
              ) : (
                currentQuestion && (
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="tag">{currentQuestion.categoryLabel}</span>
                      <span className="font-mono text-xs font-semibold text-muted tabular-nums">
                        Soal {currentQuestionIdx + 1} / {activeQuestions.length}
                      </span>
                    </div>

                    <h2 className="mt-4 text-base leading-snug font-extrabold text-ink sm:text-lg">
                      {currentQuestion.question}
                    </h2>

                    {currentQuestion.anatomicalHint && (
                      <p className="latin mt-2 text-xs text-muted">
                        Petunjuk anatomis: {currentQuestion.anatomicalHint}
                      </p>
                    )}

                    <div className="mt-5 space-y-2.5">
                      {currentQuestion.options.map((opt, idx) => {
                        const isSelected = selectedOption === idx;
                        const isCorrect = idx === currentQuestion.correctIndex;

                        let styleClass =
                          'border-line bg-surface text-ink hover:border-primary/40 hover:bg-tile';
                        if (isAnswerChecked) {
                          if (isCorrect) {
                            styleClass = 'border-ok bg-ok-wash text-ink';
                          } else if (isSelected) {
                            styleClass = 'border-bad bg-bad-wash text-ink';
                          } else {
                            styleClass = 'border-line bg-tile text-muted';
                          }
                        } else if (isSelected) {
                          styleClass = 'border-primary bg-primary-wash text-primary';
                        }

                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={isAnswerChecked}
                            onClick={() => setSelectedOption(idx)}
                            aria-pressed={isSelected}
                            className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-xs font-semibold transition-colors disabled:cursor-default sm:text-sm ${styleClass}`}
                          >
                            <span>{opt}</span>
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
                        <div className="mini-tile mt-5 border-primary/20 p-4">
                          <p className="text-xs font-bold text-ink">Pembahasan Anatomi:</p>
                          <p className="mt-1 text-xs leading-relaxed text-muted">
                            {currentQuestion.explanation}
                          </p>
                          {currentQuestion.relatedOrganSlug && (
                            <Link
                              to={`/organs/${currentQuestion.relatedOrganSlug}`}
                              className="mt-2 inline-block text-xs font-bold text-primary hover:underline"
                            >
                              Pelajari detail organ terkait →
                            </Link>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                      <span className="text-xs font-semibold text-muted">
                        Skor sementara: {score} benar
                      </span>

                      {!isAnswerChecked ? (
                        <button
                          type="button"
                          disabled={selectedOption === null}
                          onClick={handleCheckAnswer}
                          className="btn btn-primary btn-sm px-5 text-xs font-bold"
                        >
                          Periksa Jawaban
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={handleNextQuestion}
                          className="btn btn-primary btn-sm px-5 text-xs font-bold"
                        >
                          {currentQuestionIdx + 1 < activeQuestions.length
                            ? 'Soal Berikutnya →'
                            : 'Lihat Skor Akhir'}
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
