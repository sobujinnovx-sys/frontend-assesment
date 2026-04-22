"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Exam } from "@/types/exam";
import { Button } from "@/components/atoms/Button";
import { ProgressBar } from "@/components/atoms/ProgressBar";
import { QuestionOption } from "@/components/molecules/QuestionOption";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { submitExam } from "@/store/slices/examsSlice";

interface ExamRunnerProps {
  exam: Exam;
}

export function ExamRunner({ exam }: ExamRunnerProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const userEmail = useAppSelector((state) => state.auth.currentUserEmail);

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [error, setError] = useState("");

  const answeredCount = useMemo(
    () => Object.keys(answers).length,
    [answers]
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!userEmail) {
      router.push("/login");
      return;
    }

    if (answeredCount !== exam.questions.length) {
      setError("Please answer all questions before submitting.");
      return;
    }

    const attemptId = crypto.randomUUID();

    dispatch(
      submitExam({
        attemptId,
        examId: exam.id,
        userEmail,
        answers,
      })
    );

    router.push(`/result/${attemptId}`);
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="rounded-2xl border border-slate-700 bg-slate-900/60 p-5">
        <ProgressBar current={answeredCount} total={exam.questions.length} />
      </div>

      {exam.questions.map((question, index) => (
        <article
          key={question.id}
          className="rounded-2xl border border-slate-700 bg-slate-900/80 p-5"
        >
          <p className="text-xs uppercase tracking-[0.14em] text-cyan-200">
            Question {index + 1}
          </p>
          <h2 className="mt-2 text-lg font-semibold text-slate-100">{question.prompt}</h2>
          <div className="mt-4 space-y-3">
            {question.options.map((option) => (
              <QuestionOption
                key={option.id}
                optionId={option.id}
                optionText={option.text}
                name={question.id}
                checked={answers[question.id] === option.id}
                onChange={(value) => {
                  setAnswers((current) => ({
                    ...current,
                    [question.id]: value,
                  }));
                }}
              />
            ))}
          </div>
        </article>
      ))}

      {error && <p className="text-sm font-medium text-rose-300">{error}</p>}

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit">Submit Exam</Button>
        <Button type="button" variant="ghost" onClick={() => router.push("/exams")}>
          Back to Exams
        </Button>
      </div>
    </form>
  );
}
