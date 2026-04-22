interface MainTemplateProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function MainTemplate({ title, subtitle, children }: MainTemplateProps) {
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 text-slate-100 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl space-y-8">
        <header className="rounded-3xl border border-slate-700/70 bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/40 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">পরীক্ষা দাও</p>
          <h1 className="mt-2 text-2xl font-bold sm:text-3xl">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-slate-300">{subtitle}</p>}
        </header>
        {children}
      </div>
    </main>
  );
}
