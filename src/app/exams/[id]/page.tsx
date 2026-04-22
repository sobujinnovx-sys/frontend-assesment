"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { ExamRunner } from "@/components/organisms/ExamRunner";
import { MainTemplate } from "@/components/templates/MainTemplate";
import { Button } from "@/components/atoms/Button";
import { useAuthGuard } from "@/lib/useAuthGuard";
import { useAppSelector } from "@/store/hooks";

interface ExamPageProps {
  params: {
    id: string;
  };
}

export default function ExamPage({ params }: ExamPageProps) {
  const router = useRouter();
  const isAllowed = useAuthGuard();
  const exam = useAppSelector((state) =>
    state.exams.exams.find((item) => item.id === params.id)
  );

  const subtitle = useMemo(() => {
    if (!exam) {
      return "The exam you requested is not available.";
    }

    return `${exam.questions.length} questions • ${exam.durationMinutes} minutes`;
  }, [exam]);

  if (!isAllowed) {
    return null;
  }

  return (
    <MainTemplate title={exam?.title || "Exam Not Found"} subtitle={subtitle}>
      {exam ? (
        <ExamRunner exam={exam} />
      ) : (
        <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 p-6 text-rose-200">
          <p>Exam not found.</p>
          <Button className="mt-4" onClick={() => router.push("/exams")}>Go Back</Button>
        </div>
      )}
    </MainTemplate>
  );
}
