"use client";

import { StatCard } from "@/components/stat-card";
import { mad } from "@/lib/format";
import { Building2, Percent, ShieldAlert, UserPlus, Users, UserX } from "lucide-react";
import { FormEvent, useState } from "react";

type Owner = { name: string; city: string; status: string; revenue: number };
type Admin = { name: string; email: string; role: string };

export function AdminDashboardClient() {
  const [owners, setOwners] = useState<Owner[]>([
    { name: "Atlas Keys", city: "Marrakech", status: "Actif", revenue: 186000 },
    { name: "Coastline Immo", city: "Taghazout", status: "Actif", revenue: 94000 },
    { name: "Casa Prime", city: "Casablanca", status: "Verification", revenue: 42000 }
  ]);
  const [admins, setAdmins] = useState<Admin[]>([
    { name: "Admin principal", email: "admin@stayagency.ma", role: "Principal" },
    { name: "Equipe reservations", email: "operations@stayagency.ma", role: "Admin" }
  ]);
  const [commissionRate, setCommissionRate] = useState(15);

  const totalRevenue = owners.reduce((sum, owner) => sum + owner.revenue, 0);
  const commissionDue = Math.round(totalRevenue * (commissionRate / 100));

  const suspendOwner = (name: string) => {
    setOwners((items) => items.map((item) => (item.name === name ? { ...item, status: "Suspendu" } : item)));
  };

  const addAdmin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const name = String(form.get("name") ?? "").trim();
    if (!email || !name) return;
    setAdmins((items) => [{ name, email, role: "Admin" }, ...items]);
    event.currentTarget.reset();
  };

  const removeAdmin = (email: string) => {
    setAdmins((items) => items.filter((item) => item.email !== email || item.role === "Principal"));
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Menu admin prive</h1>
          <p className="mt-1 text-sm text-ink/60 dark:text-linen/60">Accessible uniquement apres connexion avec un compte admin autorise.</p>
        </div>
        <label className="flex items-center gap-3 rounded-full border border-ink/10 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/10">
          <Percent size={18} className="text-clay" />
          <input value={commissionRate} onChange={(event) => setCommissionRate(Number(event.target.value))} type="number" min="1" max="50" className="w-12 bg-transparent text-sm font-semibold outline-none" />
          <span className="text-sm font-semibold">%</span>
        </label>
      </div>

      <section className="grid gap-4 md:grid-cols-4">
        <StatCard label="Volume cash prevu" value={mad(totalRevenue)} delta="+ session test" />
        <StatCard label="Commission due" value={mad(commissionDue)} />
        <StatCard label="Proprietaires" value={String(owners.length)} />
        <StatCard label="Admins" value={String(admins.length)} />
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="rounded-lg border border-ink/10 bg-white p-5 dark:border-white/10 dark:bg-white/10">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">Proprietaires</h2>
            <Building2 size={18} className="text-clay" />
          </div>
          <div className="space-y-3">
            {owners.map((owner) => (
              <div key={owner.name} className="grid gap-3 rounded-lg border border-ink/10 p-4 text-sm dark:border-white/10 sm:grid-cols-[1fr_auto_auto_auto] sm:items-center">
                <div><strong>{owner.name}</strong><p className="text-ink/50 dark:text-linen/50">{owner.city}</p></div>
                <span className="rounded-full bg-linen px-3 py-1 text-xs dark:bg-white/10">{owner.status}</span>
                <strong>{mad(owner.revenue)}</strong>
                <button onClick={() => suspendOwner(owner.name)} className="rounded-full border border-ink/10 px-4 py-2 text-xs font-semibold transition hover:bg-ink hover:text-white dark:border-white/10">Suspendre</button>
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-lg border border-ink/10 bg-white p-5 dark:border-white/10 dark:bg-white/10">
            <h2 className="mb-4 font-semibold">Actions admin</h2>
            <button className="mb-2 flex w-full items-center gap-3 rounded-lg border border-ink/10 px-4 py-3 text-left text-sm transition hover:bg-linen dark:border-white/10 dark:hover:bg-white/10">
              <Users size={18} className="text-clay" /> Gerer les clients
            </button>
            <button className="mb-2 flex w-full items-center gap-3 rounded-lg border border-ink/10 px-4 py-3 text-left text-sm transition hover:bg-linen dark:border-white/10 dark:hover:bg-white/10">
              <Percent size={18} className="text-clay" /> Commission active: {commissionRate}%
            </button>
            <button className="flex w-full items-center gap-3 rounded-lg border border-ink/10 px-4 py-3 text-left text-sm transition hover:bg-linen dark:border-white/10 dark:hover:bg-white/10">
              <ShieldAlert size={18} className="text-clay" /> Controle proprietaires
            </button>
          </div>

          <div className="rounded-lg border border-ink/10 bg-white p-5 dark:border-white/10 dark:bg-white/10">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold">Comptes admin</h2>
              <UserPlus size={18} className="text-clay" />
            </div>
            <form onSubmit={addAdmin} className="mb-4 grid gap-2">
              <input name="name" placeholder="Nom admin" className="rounded-lg border border-ink/10 bg-transparent px-3 py-2 text-sm outline-none dark:border-white/10" />
              <input name="email" type="email" placeholder="email@domaine.ma" className="rounded-lg border border-ink/10 bg-transparent px-3 py-2 text-sm outline-none dark:border-white/10" />
              <button className="flex items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 text-sm font-semibold text-white transition hover:bg-clay dark:bg-linen dark:text-ink">
                <UserPlus size={16} /> Ajouter un admin
              </button>
            </form>
            <div className="space-y-3">
              {admins.map((admin) => (
                <div key={admin.email} className="rounded-lg border border-ink/10 p-3 text-sm dark:border-white/10">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <strong>{admin.name}</strong>
                      <p className="text-ink/50 dark:text-linen/50">{admin.email}</p>
                    </div>
                    {admin.role === "Principal" ? (
                      <span className="rounded-full bg-linen px-3 py-1 text-xs dark:bg-white/10">{admin.role}</span>
                    ) : (
                      <button onClick={() => removeAdmin(admin.email)} title="Retirer admin" className="grid h-8 w-8 place-items-center rounded-full border border-ink/10 dark:border-white/10">
                        <UserX size={15} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
