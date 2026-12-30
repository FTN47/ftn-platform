export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-[#080b12] px-6 py-10 text-white">
      <div className="mx-auto max-w-xl">
        <a href="/" className="text-xl font-black tracking-[.22em]">FTN<span className="text-cyan-400">.</span></a>
        <div className="mt-12 rounded-3xl border border-white/10 bg-white/[.03] p-8">
          <p className="text-sm font-semibold uppercase tracking-[.2em] text-cyan-400">Join FTN</p>
          <h1 className="mt-3 text-3xl font-bold">Crea tu cuenta</h1>
          <p className="mt-2 text-slate-400">Prepara tu perfil de trader.</p>
          <form className="mt-8 grid gap-5 sm:grid-cols-2">
            <label className="text-sm text-slate-300">Nombre<input required autoComplete="given-name" placeholder="Nombre" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b111b] px-4 py-3 text-white outline-none focus:border-cyan-400" /></label>
            <label className="text-sm text-slate-300">Apellido<input required autoComplete="family-name" placeholder="Apellido" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b111b] px-4 py-3 text-white outline-none focus:border-cyan-400" /></label>
            <label className="text-sm text-slate-300 sm:col-span-2">Correo electrónico<input type="email" required autoComplete="email" placeholder="tu@email.com" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b111b] px-4 py-3 text-white outline-none focus:border-cyan-400" /></label>
            <label className="text-sm text-slate-300">Contraseña<input type="password" required minLength={8} autoComplete="new-password" placeholder="Mínimo 8 caracteres" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b111b] px-4 py-3 text-white outline-none focus:border-cyan-400" /></label>
            <label className="text-sm text-slate-300">Confirmar contraseña<input type="password" required minLength={8} autoComplete="new-password" placeholder="Repite la contraseña" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b111b] px-4 py-3 text-white outline-none focus:border-cyan-400" /></label>
            <button type="button" disabled className="cursor-not-allowed rounded-xl bg-cyan-400/40 px-5 py-3 font-bold text-slate-950 sm:col-span-2">Registro — próximamente</button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-400">¿Ya tienes cuenta? <a className="font-semibold text-cyan-400" href="/login">Iniciar sesión</a></p>
          <p className="mt-6 text-xs leading-5 text-slate-500">Vista preliminar. El registro y la verificación de identidad aún no están habilitados. No introduzcas datos reales.</p>
        </div>
      </div>
    </main>
  );
}
