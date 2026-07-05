import { StatCard } from "@/components/stat-card";
import { bookings, listings } from "@/lib/mock-data";
import { mad } from "@/lib/format";
import { CalendarCheck, Home, ImagePlus, Plus, ReceiptText, WalletCards } from "lucide-react";

export default function AgencyDashboard() {
  const cashTotal = 8864;
  const commissionDue = Math.round(cashTotal * 0.15);
  const ownerBalance = cashTotal - commissionDue;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Tableau de bord proprietaire</h1>
          <p className="mt-1 text-sm text-ink/60 dark:text-linen/60">Youssef Benali · Marrakech</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-clay dark:bg-linen dark:text-ink">
          <Plus size={18} /> Ajouter une maison
        </button>
      </div>

      <section className="grid gap-4 md:grid-cols-4">
        <StatCard label="Cash encaisse" value={mad(cashTotal)} delta="+18%" />
        <StatCard label="Solde proprietaire net" value={mad(ownerBalance)} />
        <StatCard label="Commission a payer" value={mad(commissionDue)} />
        <StatCard label="Demandes" value="42" delta="+7 cette semaine" />
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="rounded-lg border border-ink/10 bg-white p-5 dark:border-white/10 dark:bg-white/10">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">Demandes recentes</h2>
            <CalendarCheck size={18} className="text-clay" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead className="text-ink/50 dark:text-linen/50">
                <tr><th className="py-3">ID</th><th>Client</th><th>Maison</th><th>Statut</th><th>Total cash</th><th>Commission 15%</th></tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id} className="border-t border-ink/10 dark:border-white/10">
                    <td className="py-4 font-medium">{booking.id}</td>
                    <td>{booking.guest}</td>
                    <td>{booking.listing}</td>
                    <td><span className="rounded-full bg-linen px-3 py-1 text-xs dark:bg-white/10">{booking.status}</span></td>
                    <td>{mad(booking.total)}</td>
                    <td>{mad(booking.commission)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-lg border border-ink/10 bg-white p-5 dark:border-white/10 dark:bg-white/10">
            <h2 className="mb-4 font-semibold">Gestion rapide</h2>
            {[
              { icon: Home, label: "Modifier mes maisons" },
              { icon: ImagePlus, label: "Telecharger des photos" },
              { icon: WalletCards, label: "Voir mon solde net" },
              { icon: ReceiptText, label: "Regler la commission" }
            ].map((item) => (
              <button key={item.label} className="mb-2 flex w-full items-center gap-3 rounded-lg border border-ink/10 px-4 py-3 text-left text-sm transition hover:bg-linen dark:border-white/10 dark:hover:bg-white/10">
                <item.icon size={18} className="text-clay" />
                {item.label}
              </button>
            ))}
          </div>
          <div className="rounded-lg border border-ink/10 bg-white p-5 dark:border-white/10 dark:bg-white/10">
            <h2 className="mb-4 font-semibold">Maisons actives</h2>
            <div className="space-y-3">
              {listings.map((listing) => (
                <div key={listing.id} className="flex items-center justify-between gap-3 text-sm">
                  <span>{listing.title}</span>
                  <strong>{mad(listing.price)}</strong>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
