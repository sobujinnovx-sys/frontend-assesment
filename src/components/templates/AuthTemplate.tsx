interface AuthTemplateProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function AuthTemplate({ title, subtitle, children }: AuthTemplateProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_#0ea5e9_0%,_#020617_45%,_#020617_100%)]" />
      <div className="absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
      <div className="absolute -right-16 bottom-8 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl" />

      <section className="relative w-full max-w-md rounded-3xl border border-slate-700 bg-slate-950/80 p-8 shadow-2xl shadow-cyan-900/30 backdrop-blur-sm">
        <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">Trainee Assessment</p>
        <h1 className="mt-3 text-3xl font-bold text-slate-100">{title}</h1>
        <p className="mt-2 text-sm text-slate-300">{subtitle}</p>
        <div className="mt-8">{children}</div>
      </section>
    </main>
  );
}
