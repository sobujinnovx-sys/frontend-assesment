"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/store/hooks";

export function useAuthGuard() {
  const router = useRouter();
  const currentUserEmail = useAppSelector((state) => state.auth.currentUserEmail);

  useEffect(() => {
    if (!currentUserEmail) {
      router.push("/login");
    }
  }, [currentUserEmail, router]);

  return Boolean(currentUserEmail);
}
