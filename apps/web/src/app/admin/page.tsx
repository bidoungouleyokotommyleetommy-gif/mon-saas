import { StatCard } from "@/components/stat-card";
import { mad } from "@/lib/format";
import { Building2, Percent, ShieldAlert, UserPlus, Users, UserX } from "lucide-react";

export default function AdminDashboard() {
  const agencies = [
    { name: "Atlas Keys", city: "Marrakech", status: "Active", revenue: 186000 },
    { name: "Coastline Immo", city: "Taghazout", status: "Active", revenue: 94000 },
    { name: "Casa Prime", city: "Casablanca", status: "Verification", revenue: 42000 }
  ];
  const admins = [
    { name: "Admin principal", email: "admin@stayagency.ma", role: "Principal" },
    { name: "Equipe reservations", email: "operations@stayagency.ma", role: "Admin" }
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Menu admin prive</h1>
          <p className="mt-1 text-sm text-ink/60 dark:text-linen/60">Accessible uniquement apres connexion avec un compte admin autorise.</p>
        </div>
        <div className="flex items-center gap-3 rounded-full border border-ink/10 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/10">
          <Percent size={18} className="text-clay" />
          <span className="text-sm font-semibold">Commission 15%</span>
        </div>
      </div>

      <section className="grid gap-4 md:grid-cols-4">
        <StatCard label="Volume cash prevu" value={mad(322000)} delta="+22%" />
        <StatCard label="Commission due" value={mad(48300)} />
        <StatCard label="Proprietaires" value="128" />
        <StatCard label="Utilisateurs" value="12 480" delta="+310" />
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="rounded-lg border border-ink/10 bg-white p-5 dark:border-white/10 dark:bg-white/10">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">Proprietaires</h2>
            <Building2 size={18} className="text-clay" />
          </div>
          <div className="space-y-3">
            {agencies.map((agency) => (
              <div key={agency.name} className="grid gap-3 rounded-lg border border-ink/10 p-4 text-sm dark:border-white/10 sm:grid-cols-[1fr_auto_auto_auto] sm:items-center">
                <div><strong>{agency.name}</strong><p className="text-ink/50 dark:text-linen/50">{agency.city}</p></div>
                <span className="rounded-full bg-linen px-3 py-1 text-xs dark:bg-white/10">{agency.status}</span>
                <strong>{mad(agency.revenue)}</strong>
                <button className="rounded-full border border-ink/10 px-4 py-2 text-xs font-semibold transition hover:bg-ink hover:text-white dark:border-white/10">Gerer</button>
              </div>
            ))}
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-lg border border-ink/10 bg-white p-5 dark:border-white/10 dark:bg-white/10">
            <h2 className="mb-4 font-semibold">Actions admin</h2>
            {[
              { icon: Users, label: "Gerer les clients" },
              { icon: Percent, label: "Definir la commission" },
              { icon: ShieldAlert, label: "Suspendre un proprietaire" }
            ].map((item) => (
              <button key={item.label} className="mb-2 flex w-full items-center gap-3 rounded-lg border border-ink/10 px-4 py-3 text-left text-sm transition hover:bg-linen dark:border-white/10 dark:hover:bg-white/10">
                <item.icon size={18} className="text-clay" />
                {item.label}
              </button>
            ))}
          </div>
          <div className="rounded-lg border border-ink/10 bg-white p-5 dark:border-white/10 dark:bg-white/10">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold">Comptes admin</h2>
              <UserPlus size={18} className="text-clay" />
            </div>
            <div className="space-y-3">
              {admins.map((admin) => (
                <div key={admin.email} className="rounded-lg border border-ink/10 p-3 text-sm dark:border-white/10">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <strong>{admin.name}</strong>
                      <p className="text-ink/50 dark:text-linen/50">{admin.email}</p>
                    </div>
                    <span className="rounded-full bg-linen px-3 py-1 text-xs dark:bg-white/10">{admin.role}</span>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 text-sm font-semibold text-white transition hover:bg-clay dark:bg-linen dark:text-ink">
              <UserPlus size={16} /> Ajouter un admin
            </button>
            <button className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-ink/10 px-4 py-3 text-sm font-semibold transition hover:bg-linen dark:border-white/10 dark:hover:bg-white/10">
              <UserX size={16} /> Retirer un admin
            </button>
          </div>
          <div className="rounded-lg border border-ink/10 bg-white p-5 dark:border-white/10 dark:bg-white/10">
            <h2 className="font-semibold">IA future</h2>
            <p className="mt-3 text-sm text-ink/60 dark:text-linen/60">Recommandations, recherche intelligente, chat, estimation de prix et detection de fraude sont isoles cote API pour ajout progressif.</p>
          </div>
        </aside>
      </section>
    </main>
  );
}
