"use client";

import Link from "next/link";
import { useAppSelector } from "@/store/hooks";

interface ResultSummaryProps {
  attemptId: string;
}

export function ResultSummary({ attemptId }: ResultSummaryProps) {
  const attempt = useAppSelector((state) =>
    state.exams.attempts.find((item) => item.id === attemptId)
  );
  const exam = useAppSelector((state) =>
    state.exams.exams.find((item) => item.id === attempt?.examId)
  );

  if (!attempt || !exam) {
    return (
      <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 p-6 text-rose-200">
        Result was not found. Please take an exam first.
      </div>
    );
  }

  const percentage = Math.round((attempt.score / attempt.totalQuestions) * 100);

  return (
    <section className="space-y-6 rounded-3xl border border-slate-700 bg-slate-900/80 p-6 md:p-8">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">Exam Result</p>
        <h1 className="text-2xl font-bold text-white">{exam.title}</h1>
        <p className="text-sm text-slate-300">Submitted at {new Date(attempt.submittedAt).toLocaleString()}</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-700 bg-slate-950 p-4 text-center">
          <p className="text-xs uppercase text-slate-400">Score</p>
          <p className="mt-2 text-3xl font-bold text-cyan-300">{attempt.score}</p>
        </div>
        <div className="rounded-2xl border border-slate-700 bg-slate-950 p-4 text-center">
          <p className="text-xs uppercase text-slate-400">Total</p>
          <p className="mt-2 text-3xl font-bold text-slate-100">{attempt.totalQuestions}</p>
        </div>
        <div className="rounded-2xl border border-slate-700 bg-slate-950 p-4 text-center">
          <p className="text-xs uppercase text-slate-400">Percentage</p>
          <p className="mt-2 text-3xl font-bold text-emerald-300">{percentage}%</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/exams"
          className="inline-flex h-11 items-center justify-center rounded-xl bg-cyan-500 px-5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          Back to Exam List
        </Link>
        <Link
          href={`/exams/${exam.id}`}
          className="inline-flex h-11 items-center justify-center rounded-xl border border-slate-600 px-5 text-sm font-semibold text-slate-100 transition hover:bg-slate-800"
        >
          Retake Exam
        </Link>
      </div>
    </section>
  );
}
