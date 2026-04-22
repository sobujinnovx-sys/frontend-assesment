import { AuthTemplate } from "@/components/templates/AuthTemplate";
import { LoginForm } from "@/components/organisms/LoginForm";

export default function LoginPage() {
  return (
    <AuthTemplate
      title="Login"
      subtitle="Sign in with your registered name and email to start the exam."
    >
      <LoginForm />
    </AuthTemplate>
  );
}
