import { InputHTMLAttributes } from "react";
import { Input } from "@/components/atoms/Input";
import { Label } from "@/components/atoms/Label";

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string;
}

export function FormField({ id, label, error, ...props }: FormFieldProps) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} hasError={Boolean(error)} {...props} />
      {error && <p className="mt-2 text-xs text-rose-300">{error}</p>}
    </div>
  );
}
