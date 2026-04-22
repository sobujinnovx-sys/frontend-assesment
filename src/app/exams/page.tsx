"use client";

import { ExamList } from "@/components/organisms/ExamList";
import { MainTemplate } from "@/components/templates/MainTemplate";
import { useAuthGuard } from "@/lib/useAuthGuard";

export default function ExamListPage() {
  const isAllowed = useAuthGuard();

  if (!isAllowed) {
    return null;
  }

  return (
    <MainTemplate
      title="Available Exams"
      subtitle="Select any exam and submit answers to get immediate results."
    >
      <ExamList />
    </MainTemplate>
  );
}
