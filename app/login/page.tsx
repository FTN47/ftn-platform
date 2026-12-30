"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setIsLoading(true);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMessage("No pudimos iniciar sesión. Revisa tus datos e inténtalo de nuevo.");
        return;
      }

      router.replace("/dashboard");
      router.refresh();
    } catch {
      setErrorMessage("FTN todavía no está conectado a Supabase. Configura las variables del proyecto para activar el acceso.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#080b12] px-6 py-10 text-white">
      <div className="mx-auto max-w-md">
        <Link href="/" className="text-xl font-black tracking-[.22em]">FTN<span className="text-cyan-400">.</span></Link>
        <div className="mt-14 rounded-3xl border border-white/10 bg-white/[.03] p-8">
          <p className="text-sm font-semibold uppercase tracking-[.2em] text-cyan-400">Trader access</p>
          <h1 className="mt-3 text-3xl font-bold">Bienvenido de nuevo</h1>
          <p className="mt-2 text-slate-400">Accede a tu espacio de trader FTN.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <label className="block text-sm text-slate-300">
              Correo electrónico
              <input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="tu@email.com" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b111b] px-4 py-3 text-white outline-none focus:border-cyan-400" />
            </label>
            <label className="block text-sm text-slate-300">
              Contraseña
              <input type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Tu contraseña" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b111b] px-4 py-3 text-white outline-none focus:border-cyan-400" />
            </label>

            {errorMessage && <p role="alert" className="rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-200">{errorMessage}</p>}

            <button type="submit" disabled={isLoading} className="w-full rounded-xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-wait disabled:opacity-60">
              {isLoading ? "Entrando..." : "Iniciar sesión"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-400">¿Todavía no tienes cuenta? <Link className="font-semibold text-cyan-400" href="/register">Crear cuenta</Link></p>
          <p className="mt-6 text-xs leading-5 text-slate-500">La autenticación se gestiona mediante Supabase. Nunca compartas tu contraseña con el equipo FTN.</p>
        </div>
      </div>
    </main>
  );
}
