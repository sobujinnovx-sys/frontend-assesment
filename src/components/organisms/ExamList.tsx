"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/atoms/Badge";
import { Button } from "@/components/atoms/Button";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { logout } from "@/store/slices/authSlice";

export function ExamList() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const exams = useAppSelector((state) => state.exams.exams);
  const attempts = useAppSelector((state) => state.exams.attempts);
  const currentUserEmail = useAppSelector((state) => state.auth.currentUserEmail);
  const currentUser = useAppSelector((state) =>
    state.users.users.find((item) => item.email === state.auth.currentUserEmail)
  );

  const totalAttempts = attempts.filter(
    (attempt) => attempt.userEmail === currentUserEmail
  ).length;

  return (
    <section className="space-y-8">
      <header className="flex flex-col gap-4 rounded-3xl border border-slate-700/70 bg-slate-900/70 p-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-slate-300">Welcome back</p>
          <h1 className="mt-1 text-2xl font-bold text-white">{currentUser?.name}</h1>
          <p className="mt-1 text-sm text-slate-400">{currentUser?.email}</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge>{totalAttempts} attempt(s)</Badge>
          <Button
            variant="ghost"
            onClick={() => {
              dispatch(logout());
              router.push("/login");
            }}
          >
            Logout
          </Button>
        </div>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {exams.map((exam) => (
          <article
            key={exam.id}
            className="rounded-3xl border border-slate-700 bg-slate-900/70 p-6 shadow-xl shadow-cyan-500/5"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">Assessment</p>
            <h2 className="mt-3 text-xl font-semibold text-white">{exam.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">{exam.description}</p>
            <div className="mt-5 flex items-center justify-between text-sm text-slate-300">
              <span>{exam.questions.length} Questions</span>
              <span>{exam.durationMinutes} Minutes</span>
            </div>
            <Link
              href={`/exams/${exam.id}`}
              className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-xl bg-cyan-500 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
            >
              Start Exam
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
