"use client";

import { MainTemplate } from "@/components/templates/MainTemplate";
import { ResultSummary } from "@/components/organisms/ResultSummary";
import { useAuthGuard } from "@/lib/useAuthGuard";

interface ResultPageProps {
  params: {
    attemptId: string;
  };
}

export default function ResultPage({ params }: ResultPageProps) {
  const isAllowed = useAuthGuard();

  if (!isAllowed) {
    return null;
  }

  return (
    <MainTemplate
      title="Your Result"
      subtitle="Your score is generated immediately after exam submission."
    >
      <ResultSummary attemptId={params.attemptId} />
    </MainTemplate>
  );
}
