"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");

    if (password !== confirmPassword) {
      setErrorMessage("Las contraseñas no coinciden.");
      return;
    }

    if (password.length < 10) {
      setErrorMessage("Usa una contraseña de al menos 10 caracteres.");
      return;
    }

    setIsLoading(true);

    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            first_name: firstName.trim(),
            last_name: lastName.trim(),
          },
          emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL || window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        setErrorMessage("No pudimos crear la cuenta. Revisa los datos o inténtalo más tarde.");
        return;
      }

      if (data.session) {
        router.replace("/dashboard");
        router.refresh();
        return;
      }

      setSuccessMessage("¡Registro recibido! Revisa tu correo y confirma la dirección para activar el acceso.");
    } catch {
      setErrorMessage("FTN todavía no está conectado a Supabase. Configura las variables del proyecto para activar el registro.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#080b12] px-6 py-10 text-white">
      <div className="mx-auto max-w-xl">
        <Link href="/" className="text-xl font-black tracking-[.22em]">FTN<span className="text-cyan-400">.</span></Link>
        <div className="mt-12 rounded-3xl border border-white/10 bg-white/[.03] p-8">
          <p className="text-sm font-semibold uppercase tracking-[.2em] text-cyan-400">Join FTN</p>
          <h1 className="mt-3 text-3xl font-bold">Crea tu cuenta</h1>
          <p className="mt-2 text-slate-400">Prepara tu perfil de trader.</p>

          <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
            <label className="text-sm text-slate-300">
              Nombre
              <input required autoComplete="given-name" value={firstName} onChange={(event) => setFirstName(event.target.value)} placeholder="Nombre" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b111b] px-4 py-3 text-white outline-none focus:border-cyan-400" />
            </label>
            <label className="text-sm text-slate-300">
              Apellido
              <input required autoComplete="family-name" value={lastName} onChange={(event) => setLastName(event.target.value)} placeholder="Apellido" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b111b] px-4 py-3 text-white outline-none focus:border-cyan-400" />
            </label>
            <label className="text-sm text-slate-300 sm:col-span-2">
              Correo electrónico
              <input type="email" required autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="tu@email.com" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b111b] px-4 py-3 text-white outline-none focus:border-cyan-400" />
            </label>
            <label className="text-sm text-slate-300">
              Contraseña
              <input type="password" required minLength={10} autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Mínimo 10 caracteres" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b111b] px-4 py-3 text-white outline-none focus:border-cyan-400" />
            </label>
            <label className="text-sm text-slate-300">
              Confirmar contraseña
              <input type="password" required minLength={10} autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Repite la contraseña" className="mt-2 w-full rounded-xl border border-white/10 bg-[#0b111b] px-4 py-3 text-white outline-none focus:border-cyan-400" />
            </label>

            {errorMessage && <p role="alert" className="rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-200 sm:col-span-2">{errorMessage}</p>}
            {successMessage && <p role="status" className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 p-3 text-sm text-cyan-100 sm:col-span-2">{successMessage}</p>}

            <button type="submit" disabled={isLoading} className="rounded-xl bg-cyan-400 px-5 py-3 font-bold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-wait disabled:opacity-60 sm:col-span-2">
              {isLoading ? "Creando cuenta..." : "Crear cuenta"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-400">¿Ya tienes cuenta? <Link className="font-semibold text-cyan-400" href="/login">Iniciar sesión</Link></p>
          <p className="mt-6 text-xs leading-5 text-slate-500">La autenticación y confirmación de correo se gestionan mediante Supabase. No se activa ninguna cuenta de trading al registrarse.</p>
        </div>
      </div>
    </main>
  );
}
