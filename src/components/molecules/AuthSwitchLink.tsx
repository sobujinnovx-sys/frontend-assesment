import Link from "next/link";

interface AuthSwitchLinkProps {
  text: string;
  linkText: string;
  href: string;
}

export function AuthSwitchLink({ text, linkText, href }: AuthSwitchLinkProps) {
  return (
    <p className="text-sm text-slate-300">
      {text}{" "}
      <Link className="font-semibold text-cyan-300 hover:text-cyan-200" href={href}>
        {linkText}
      </Link>
    </p>
  );
}
