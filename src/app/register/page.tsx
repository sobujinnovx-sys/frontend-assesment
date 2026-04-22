import { AuthTemplate } from "@/components/templates/AuthTemplate";
import { RegisterForm } from "@/components/organisms/RegisterForm";

export default function RegisterPage() {
  return (
    <AuthTemplate
      title="Register"
      subtitle="Create your local account to access assessments."
    >
      <RegisterForm />
    </AuthTemplate>
  );
}
