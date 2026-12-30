import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { SignOutButton } from "./sign-out-button";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  if (!isSupabaseConfigured()) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#080b12] px-6 text-white">
        <section className="w-full max-w-xl rounded-3xl border border-white/10 bg-white/[.03] p-8">
          <p className="text-sm font-bold uppercase tracking-[.2em] text-cyan-400">FTN / Setup</p>
          <h1 className="mt-4 text-3xl font-bold">Supabase aún no está configurado.</h1>
          <p className="mt-3 leading-7 text-slate-400">El panel está protegido. Añade la URL y la publishable key de tu proyecto Supabase para activar el acceso.</p>
          <Link href="/" className="mt-7 inline-flex rounded-xl bg-cyan-400 px-5 py-3 font-bold text-slate-950">Volver al inicio</Link>
        </section>
      </main>
    );
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims?.sub) {
    redirect("/login?next=%2Fdashboard");
  }

  const email = typeof data.claims.email === "string" ? data.claims.email : "Trader FTN";

  return (
    <main className="min-h-screen bg-[#080b12] text-white">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
          <Link href="/" className="text-xl font-black tracking-[.22em]">FTN<span className="text-cyan-400">.</span></Link>
          <SignOutButton />
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-6 py-12">
        <p className="text-sm font-semibold uppercase tracking-[.2em] text-cyan-400">Trader workspace</p>
        <h1 className="mt-2 text-4xl font-bold">Bienvenido a FTN</h1>
        <p className="mt-3 text-slate-400">Sesión verificada para <span className="text-slate-200">{email}</span>.</p>

        <section className="mt-8 rounded-2xl border border-white/10 bg-[#101722] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold">Mis cuentas</h2>
            <span className="rounded-full bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">Sin cuentas activas</span>
          </div>
          <div className="mt-5 rounded-xl border border-dashed border-white/15 p-8 text-center">
            <p className="font-semibold">Tu perfil ya tiene un espacio seguro.</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">Las cuentas de evaluación aparecerán aquí cuando los programas estén aprobados y el motor de evaluación esté listo. El registro no crea una cuenta fondeada.</p>
          </div>
        </section>
        <p className="mt-8 text-xs leading-5 text-slate-500">El acceso se valida en el servidor con claims firmados por Supabase. No se muestran balances simulados ni métricas inventadas.</p>
      </div>
    </main>
  );
}
