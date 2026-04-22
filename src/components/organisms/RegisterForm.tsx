"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/atoms/Button";
import { FormField } from "@/components/molecules/FormField";
import { AuthSwitchLink } from "@/components/molecules/AuthSwitchLink";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { registerUser } from "@/store/slices/usersSlice";
import { login } from "@/store/slices/authSlice";

export function RegisterForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const users = useAppSelector((state) => state.users.users);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const normalizedName = name.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedName || !normalizedEmail) {
      setError("Name and email are required.");
      return;
    }

    const alreadyExists = users.some((item) => item.email === normalizedEmail);
    if (alreadyExists) {
      setError("An account with this email already exists.");
      return;
    }

    dispatch(registerUser({ name: normalizedName, email: normalizedEmail }));
    dispatch(login(normalizedEmail));
    router.push("/exams");
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <FormField
        id="name"
        label="Full Name"
        placeholder="Enter your name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <FormField
        id="email"
        label="Email Address"
        placeholder="Enter your email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        error={error}
      />
      <Button fullWidth type="submit">
        Create Account
      </Button>
      <AuthSwitchLink text="Already have an account?" linkText="Login" href="/login" />
    </form>
  );
}
