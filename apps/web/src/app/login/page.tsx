"use client";

import { Building2, Lock, Mail } from "lucide-react";
import { FormEvent } from "react";

export default function LoginPage() {
  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").toLowerCase();
    const adminEmail = process.env.NEXT_PUBLIC_PRIMARY_ADMIN_EMAIL ?? "admin@stayagency.ma";
    window.location.href = email === adminEmail ? "/admin" : "/agency";
  };

  return (
    <main className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
      <section className="flex items-center">
        <form onSubmit={handleLogin} className="w-full max-w-md rounded-lg border border-ink/10 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/10">
          <h1 className="text-2xl font-semibold">Connexion</h1>
          <p className="mt-2 text-sm text-ink/60 dark:text-linen/60">
            Les comptes admin n'apparaissent pas dans le menu public. Un admin autorise est dirige vers le menu admin apres connexion.
          </p>
          <div className="mt-6 space-y-4">
            <label className="block">
              <span className="text-sm font-medium">Email</span>
              <span className="mt-2 flex items-center gap-3 rounded-lg border border-ink/10 px-4 py-3 dark:border-white/10">
                <Mail size={18} className="text-clay" />
                <input name="email" className="w-full bg-transparent outline-none" placeholder="vous@email.ma" />
              </span>
            </label>
            <label className="block">
              <span className="text-sm font-medium">Mot de passe</span>
              <span className="mt-2 flex items-center gap-3 rounded-lg border border-ink/10 px-4 py-3 dark:border-white/10">
                <Lock size={18} className="text-clay" />
                <input name="password" className="w-full bg-transparent outline-none" type="password" placeholder="Mot de passe" />
              </span>
            </label>
          </div>
          <button className="mt-6 w-full rounded-full bg-clay px-5 py-3 font-semibold text-white transition hover:bg-ink">Se connecter</button>
        </form>
      </section>
      <section className="hidden overflow-hidden rounded-lg bg-ink text-white lg:block">
        <div className="relative h-full min-h-[620px] bg-[url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=85')] bg-cover bg-center">
          <div className="absolute inset-0 bg-ink/45" />
          <div className="absolute bottom-8 left-8 right-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm backdrop-blur">
              <Building2 size={16} />
              Espace proprietaires et administrateurs
            </div>
            <h2 className="mt-4 max-w-xl text-4xl font-semibold">Gestion des maisons, demandes, commissions et contacts WhatsApp depuis un seul espace.</h2>
          </div>
        </div>
      </section>
    </main>
  );
}
