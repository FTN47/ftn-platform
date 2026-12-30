import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 text-white">
      <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-white/[.03] p-9 text-center">
        <p className="text-sm font-bold uppercase tracking-[.25em] text-cyan-400">FTN / 404</p>
        <h1 className="mt-5 text-4xl font-bold">Esta página no existe.</h1>
        <p className="mt-4 leading-7 text-slate-400">Puede que el enlace haya cambiado o que la dirección esté escrita incorrectamente.</p>
        <Link href="/" className="mt-8 inline-flex rounded-xl bg-cyan-400 px-6 py-3 font-bold text-slate-950 transition hover:bg-cyan-300">Volver al inicio</Link>
      </div>
    </main>
  );
}
