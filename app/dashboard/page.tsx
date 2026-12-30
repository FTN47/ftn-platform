const stats = [
  ["Balance", "$0.00"],
  ["Profit target", "—"],
  ["Trading days", "0"],
  ["Account status", "Not active"],
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#080b12] text-white">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <a href="/" className="text-xl font-black tracking-[.22em]">FTN<span className="text-cyan-400">.</span></a>
          <a href="/login" className="text-sm text-slate-400 hover:text-white">Trader login</a>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-sm font-semibold uppercase tracking-[.2em] text-cyan-400">Trader workspace</p>
        <h1 className="mt-2 text-4xl font-bold">Dashboard</h1>
        <p className="mt-3 text-slate-400">Resumen de cuenta y progreso de evaluación.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([label, value]) => <article key={label} className="rounded-2xl border border-white/10 bg-white/[.03] p-5"><p className="text-sm text-slate-400">{label}</p><p className="mt-3 text-2xl font-bold">{value}</p></article>)}
        </div>
        <section className="mt-8 rounded-2xl border border-white/10 bg-[#101722] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-bold">My accounts</h2><span className="rounded-full bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">Preview only</span></div>
          <div className="mt-5 rounded-xl border border-dashed border-white/15 p-8 text-center">
            <p className="font-semibold">No active trading accounts</p>
            <p className="mt-2 text-sm text-slate-400">Cuando los programas estén aprobados y habilitados, aquí aparecerán tus cuentas y métricas.</p>
          </div>
        </section>
        <p className="mt-8 text-xs leading-5 text-slate-500">Este panel es una maqueta. No representa un balance real ni está conectado a un broker, motor de evaluación o sistema de pagos.</p>
      </div>
    </main>
  );
}
