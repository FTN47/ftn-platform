import Link from "next/link";

// Keep internal navigation compatible with Next.js production builds.

const programs = [
  {
    number: "01",
    name: "Challenge",
    label: "Evaluación por etapas",
    detail:
      "Demuestra disciplina y consistencia siguiendo objetivos y límites definidos antes de operar.",
    points: ["Reglas visibles antes de empezar", "Seguimiento de objetivos", "Estado de evaluación"],
  },
  {
    number: "02",
    name: "Instant Funding",
    label: "Acceso sujeto a aprobación",
    detail:
      "Un programa de acceso directo que se diseñará con condiciones, límites y criterios transparentes.",
    points: ["Condiciones publicadas", "Gestión de riesgo", "Proceso sujeto a aprobación"],
  },
];

const principles = [
  ["Reglas claras", "Las condiciones deben conocerse antes de participar."],
  ["Riesgo primero", "Los límites y la protección del capital son parte central del diseño."],
  ["Transparencia", "El estado de cada función se comunica sin prometer resultados."],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden text-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link href="/" aria-label="FTN, inicio" className="text-2xl font-black tracking-[0.22em]">
          FTN<span className="text-cyan-400">.</span>
        </Link>
        <nav aria-label="Navegación principal" className="flex items-center gap-3">
          <Link href="#programas" className="hidden px-3 py-2 text-sm text-slate-300 transition hover:text-white sm:block">Programas</Link>
          <Link href="/login" className="rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold transition hover:border-cyan-400/60 hover:bg-white/5">Acceso trader</Link>
        </nav>
      </header>

      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-24 pt-14 md:grid-cols-[1.15fr_.85fr] md:items-center md:pt-24">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[.07] px-3 py-1.5 text-xs font-semibold tracking-wide text-cyan-300">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            FUNDING & TRADING NETWORK
          </div>
          <h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl md:text-7xl">
            La disciplina abre el camino. <span className="text-cyan-400">La consistencia lo construye.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
            FTN está construyendo un espacio para traders enfocado en reglas transparentes,
            evaluación responsable y seguimiento del rendimiento.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="#programas" className="rounded-xl bg-cyan-400 px-6 py-3.5 font-bold text-slate-950 shadow-lg shadow-cyan-950/30 transition hover:-translate-y-0.5 hover:bg-cyan-300">Conocer programas</Link>
            <Link href="/register" className="rounded-xl border border-white/15 px-6 py-3.5 font-semibold transition hover:border-white/30 hover:bg-white/5">Crear perfil</Link>
          </div>
          <p className="mt-5 text-xs text-slate-500">Plataforma en desarrollo · No se ofrecen cuentas ni servicios de trading en vivo.</p>
        </div>

        <aside className="relative rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#142638] via-[#101a28] to-[#0b111b] p-7 shadow-2xl shadow-cyan-950/20 sm:p-8">
          <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="relative">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-[.2em] text-slate-400">FTN / Overview</p>
              <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1 text-[11px] font-bold text-amber-200">BUILDING</span>
            </div>
            <h2 className="mt-8 text-3xl font-bold">Construido sobre confianza.</h2>
            <p className="mt-3 max-w-sm leading-7 text-slate-400">Estamos desarrollando primero la base técnica, la seguridad y la experiencia del trader.</p>
            <div className="mt-8 space-y-3">
              {[
                ["Experiencia web", "En desarrollo", "bg-cyan-400"],
                ["Autenticación", "Pendiente de configurar", "bg-slate-500"],
                ["Pagos y trading", "Desactivados", "bg-slate-500"],
              ].map(([name, status, dot]) => (
                <div key={name} className="flex items-center justify-between gap-4 rounded-xl border border-white/[.06] bg-black/20 px-4 py-3">
                  <span className="text-sm text-slate-300">{name}</span>
                  <span className="flex items-center gap-2 whitespace-nowrap text-xs text-slate-400"><span className={`h-1.5 w-1.5 rounded-full ${dot}`} />{status}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <section id="programas" className="border-y border-white/[.07] bg-white/[.015]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-xs font-bold uppercase tracking-[.25em] text-cyan-400">Programas FTN</p>
          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-bold sm:text-4xl">Tu proceso. Tus reglas. Tu progreso.</h2>
            <p className="max-w-md text-sm leading-6 text-slate-400">Los programas se encuentran en etapa de diseño y no están disponibles para compra.</p>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-2">
            {programs.map((program) => (
              <article key={program.number} className="rounded-3xl border border-white/10 bg-[#0d1420] p-7 transition hover:border-cyan-400/30">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold tracking-[.2em] text-cyan-400">{program.number} / FTN</span>
                  <span className="rounded-full bg-white/[.06] px-3 py-1 text-xs text-slate-400">Próximamente</span>
                </div>
                <p className="mt-7 text-xs font-semibold uppercase tracking-wider text-slate-500">{program.label}</p>
                <h3 className="mt-2 text-2xl font-bold">{program.name}</h3>
                <p className="mt-3 min-h-14 leading-7 text-slate-400">{program.detail}</p>
                <ul className="mt-6 space-y-3 border-t border-white/[.07] pt-5">
                  {program.points.map((point) => <li key={point} className="flex items-center gap-3 text-sm text-slate-300"><span className="text-cyan-400">✓</span>{point}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-xs font-bold uppercase tracking-[.25em] text-cyan-400">Nuestra base</p>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Una plataforma que empieza por hacer las cosas bien.</h2>
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {principles.map(([title, detail], index) => (
            <article key={title} className="rounded-2xl border border-white/10 bg-white/[.025] p-6">
              <span className="text-sm font-bold text-cyan-400">0{index + 1}</span>
              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{detail}</p>
            </article>
          ))}
        </div>
      </section>


      <section className="border-y border-white/[.07] bg-[#0b111b]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-xs font-bold uppercase tracking-[.25em] text-cyan-400">Cómo funciona</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold sm:text-4xl">Un camino claro desde el primer día.</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              ["01", "Crea tu perfil", "Regístrate y mantén tu información y preferencias en un solo lugar."],
              ["02", "Conoce las reglas", "Revisa objetivos, límites de riesgo, costes y condiciones antes de elegir un programa."],
              ["03", "Sigue tu progreso", "Consulta el estado de tu evaluación y las acciones pendientes desde tu panel."],
            ].map(([number, title, detail]) => (
              <article key={number} className="rounded-2xl border border-white/10 bg-white/[.025] p-6">
                <span className="text-sm font-bold text-cyan-400">{number}</span>
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.25em] text-cyan-400">Diseñado para traders</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Menos confusión. Más claridad.</h2>
            <p className="mt-4 leading-7 text-slate-400">Estamos construyendo una experiencia sencilla, con información visible y procesos que se puedan revisar.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["Panel centralizado", "Perfil, cuentas, progreso y solicitudes en un solo espacio."],
              ["Reglas visibles", "Condiciones y versiones accesibles antes de participar."],
              ["Historial auditable", "Acciones y cambios importantes con registro de actividad."],
              ["Soporte organizado", "Canal de ayuda y seguimiento de consultas."],
            ].map(([title, detail]) => (
              <article key={title} className="rounded-2xl border border-white/10 bg-[#101722] p-5">
                <h3 className="font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/[.07] bg-white/[.015]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <p className="text-xs font-bold uppercase tracking-[.25em] text-cyan-400">Preguntas frecuentes</p>
          <h2 className="mt-3 text-3xl font-bold">Lo que debes saber.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {[
              ["¿Puedo comprar un challenge ahora?", "Todavía no. Los programas, precios y reglas finales no están publicados y no se aceptan pagos."],
              ["¿Las cuentas operan en mercados reales?", "La infraestructura de trading aún no está conectada. Antes de cualquier lanzamiento se explicará claramente si cada programa es simulado o utiliza capital real."],
              ["¿FTN garantiza ganancias o retiros?", "No. El trading implica riesgo y ningún resultado, aprobación o recompensa está garantizado."],
              ["¿Qué puedo hacer hoy?", "Puedes crear un perfil de acceso y conocer el desarrollo de la plataforma. El registro no activa una cuenta de trading."],
            ].map(([question, answer]) => (
              <article key={question} className="rounded-2xl border border-white/10 bg-[#0d1420] p-6">
                <h3 className="font-bold">{question}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-3xl border border-cyan-400/20 bg-gradient-to-r from-cyan-400/10 to-[#101722] p-8 sm:p-12">
          <p className="text-xs font-bold uppercase tracking-[.25em] text-cyan-300">FTN / Early access</p>
          <div className="mt-4 flex flex-col items-start justify-between gap-7 md:flex-row md:items-end">
            <div>
              <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">Sé parte de la próxima etapa.</h2>
              <p className="mt-3 max-w-xl leading-7 text-slate-300">Crea tu perfil y sigue la evolución de FTN. El acceso anticipado no requiere pago.</p>
            </div>
            <Link href="/register" className="shrink-0 rounded-xl bg-cyan-400 px-6 py-3.5 font-bold text-slate-950 transition hover:bg-cyan-300">Crear perfil gratis</Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 py-8 text-xs leading-6 text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <div><span className="font-black tracking-[.2em] text-white">FTN<span className="text-cyan-400">.</span></span><p className="mt-1">Funding & Trading Network</p></div>
          <p className="max-w-2xl">Vista preliminar. FTN no ofrece actualmente servicios de corretaje, custodia, pagos, cuentas fondeadas ni ejecución de operaciones. No se aceptan depósitos.</p>
          <span>© {new Date().getFullYear()} FTN</span>
        </div>
      </footer>
    </main>
  );
}
