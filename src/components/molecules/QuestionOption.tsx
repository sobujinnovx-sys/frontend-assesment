interface QuestionOptionProps {
  optionId: string;
  optionText: string;
  name: string;
  checked: boolean;
  onChange: (value: string) => void;
}

export function QuestionOption({
  optionId,
  optionText,
  name,
  checked,
  onChange,
}: QuestionOptionProps) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition ${
        checked
          ? "border-cyan-300 bg-cyan-400/10 text-cyan-100"
          : "border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-500"
      }`}
    >
      <input
        type="radio"
        name={name}
        value={optionId}
        checked={checked}
        onChange={() => onChange(optionId)}
        className="h-4 w-4 accent-cyan-400"
      />
      <span>{optionText}</span>
    </label>
  );
}
