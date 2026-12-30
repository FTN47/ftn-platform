const programs = [
  { name: "Challenge", detail: "Demuestra consistencia y cumple reglas de evaluación." },
  { name: "Instant Funding", detail: "Acceso directo sujeto a revisión y aprobación." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080b12] text-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a href="/" className="text-xl font-black tracking-[0.22em]">FTN<span className="text-cyan-400">.</span></a>
        <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">PLATFORM PREVIEW</span>
      </header>
      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-16 md:grid-cols-[1.2fr_.8fr] md:items-center">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[.28em] text-cyan-400">Funding & Trading Network</p>
          <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">Trade with a plan. <span className="text-cyan-400">Grow with discipline.</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">Una plataforma para traders que buscan demostrar consistencia, seguir reglas claras y avanzar con responsabilidad.</p>
          <div className="mt-9 flex flex-wrap gap-3"><a href="#programas" className="inline-block rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 hover:bg-cyan-300">Explorar programas</a><a href="/login" className="inline-block rounded-xl border border-white/15 px-6 py-3 font-semibold text-white hover:bg-white/5">Iniciar sesión</a><a href="/register" className="inline-block rounded-xl border border-white/15 px-6 py-3 font-semibold text-white hover:bg-white/5">Crear cuenta</a></div>
        </div>
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#142235] to-[#0c111b] p-7 shadow-2xl">
          <p className="text-sm text-slate-400">FTN / Platform status</p>
          <h2 className="mt-3 text-3xl font-bold">Building phase</h2>
          <p className="mt-3 leading-7 text-slate-400">Estamos preparando la infraestructura. No se aceptan depósitos ni se activan cuentas reales en esta etapa.</p>
          <div className="mt-8 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/5 p-4"><p className="text-xs text-slate-500">Trading</p><p className="mt-1 font-semibold">En desarrollo</p></div>
            <div className="rounded-2xl bg-white/5 p-4"><p className="text-xs text-slate-500">Payments</p><p className="mt-1 font-semibold">Desactivados</p></div>
          </div>
        </div>
      </section>
      <section id="programas" className="mx-auto max-w-6xl px-6 pb-20">
        <p className="text-sm font-semibold uppercase tracking-[.2em] text-cyan-400">Programas</p>
        <h2 className="mb-8 mt-2 text-3xl font-bold">Elige tu camino</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {programs.map((p) => <article key={p.name} className="rounded-2xl border border-white/10 bg-white/[.03] p-6"><h3 className="text-xl font-bold">{p.name}</h3><p className="mt-3 leading-7 text-slate-400">{p.detail}</p><span className="mt-5 inline-block rounded-full bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">Próximamente</span></article>)}
        </div>
      </section>
      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-500">© {new Date().getFullYear()} FTN. Preview — no trading or payment services are currently offered.</footer>
    </main>
  );
}
