export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#080b12] px-6 py-10 text-white">
      <div className="mx-auto max-w-md">
        <a href="/" className="text-xl font-black tracking-[.22em]">FTN<span className="text-cyan-400">.</span></a>
        <div className="mt-14 rounded-3xl border border-white/10 bg-white/[.03] p-8">
          <p className="text-sm font-semibold uppercase tracking-[.2em] text-cyan-400">Trader access</p>
          <h1 className="mt-3 text-3xl font-bold">Bienvenido de nuevo</h1>
          <p className="mt-2 text-slate-400">Accede a tu espacio de trader FTN.</p>
          <form className="mt-8 space-y-5">
            <label className="block text-sm text-slate-300">Correo electrónico<input type="email" autoComplete="email" required placeholder="tu@email.com" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b111b] px-4 py-3 text-white outline-none focus:border-cyan-400" /></label>
            <label className="block text-sm text-slate-300">Contraseña<input type="password" autoComplete="current-password" required placeholder="Tu contraseña" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b111b] px-4 py-3 text-white outline-none focus:border-cyan-400" /></label>
            <button type="button" disabled className="w-full cursor-not-allowed rounded-xl bg-cyan-400/40 px-5 py-3 font-bold text-slate-950">Inicio de sesión — próximamente</button>
          </form>
          <p className="mt-6 text-center text-sm text-slate-400">¿Todavía no tienes cuenta? <a className="font-semibold text-cyan-400" href="/register">Crear cuenta</a></p>
          <p className="mt-6 text-xs leading-5 text-slate-500">Vista preliminar. La autenticación aún no está conectada y no se recopilan ni almacenan credenciales.</p>
        </div>
      </div>
    </main>
  );
}
