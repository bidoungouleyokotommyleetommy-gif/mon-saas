"use client";

import { StatCard } from "@/components/stat-card";
import { bookings as initialBookings, listings as initialListings } from "@/lib/mock-data";
import { mad } from "@/lib/format";
import { CalendarCheck, Check, Home, ImagePlus, Plus, ReceiptText, WalletCards, X } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

type Booking = (typeof initialBookings)[number];
type Listing = (typeof initialListings)[number];

export function OwnerDashboardClient() {
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [listings, setListings] = useState<Listing[]>(initialListings);
  const [showHouseForm, setShowHouseForm] = useState(false);
  const [commissionPaid, setCommissionPaid] = useState(0);

  const acceptedBookings = bookings.filter((booking) => booking.status !== "Refusee");
  const cashTotal = acceptedBookings.reduce((sum, booking) => sum + booking.total, 0);
  const commissionDue = acceptedBookings.reduce((sum, booking) => sum + booking.commission, 0);
  const remainingCommission = Math.max(commissionDue - commissionPaid, 0);
  const ownerBalance = cashTotal - remainingCommission;

  const nextListingId = useMemo(() => `house-${listings.length + 1}`, [listings.length]);

  const updateStatus = (id: string, status: string) => {
    setBookings((items) => items.map((item) => (item.id === id ? { ...item, status } : item)));
  };

  const addHouse = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const price = Number(form.get("price") ?? 0);
    const guests = Number(form.get("guests") ?? 1);
    setListings((items) => [
      {
        id: nextListingId,
        title: String(form.get("title") ?? "Nouvelle maison"),
        city: String(form.get("city") ?? "Marrakech"),
        price,
        guests,
        bedrooms: Number(form.get("bedrooms") ?? 1),
        rating: 0,
        agency: "Mon compte proprietaire",
        image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=85",
        amenities: ["Wi-Fi", "Cuisine"],
        lat: 31.6295,
        lng: -7.9811
      },
      ...items
    ]);
    setShowHouseForm(false);
    event.currentTarget.reset();
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Tableau de bord proprietaire</h1>
          <p className="mt-1 text-sm text-ink/60 dark:text-linen/60">Youssef Benali - Marrakech</p>
        </div>
        <button onClick={() => setShowHouseForm((value) => !value)} className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-clay dark:bg-linen dark:text-ink">
          <Plus size={18} /> Ajouter une maison
        </button>
      </div>

      {showHouseForm ? (
        <form onSubmit={addHouse} className="mb-6 grid gap-3 rounded-lg border border-ink/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-white/10 md:grid-cols-5">
          <input name="title" required placeholder="Nom de la maison" className="rounded-lg border border-ink/10 bg-transparent px-3 py-2 text-sm outline-none dark:border-white/10" />
          <input name="city" required placeholder="Ville" className="rounded-lg border border-ink/10 bg-transparent px-3 py-2 text-sm outline-none dark:border-white/10" />
          <input name="price" required type="number" min="1" placeholder="Prix/nuit" className="rounded-lg border border-ink/10 bg-transparent px-3 py-2 text-sm outline-none dark:border-white/10" />
          <input name="guests" required type="number" min="1" placeholder="Personnes" className="rounded-lg border border-ink/10 bg-transparent px-3 py-2 text-sm outline-none dark:border-white/10" />
          <button className="rounded-lg bg-clay px-4 py-2 text-sm font-semibold text-white">Publier</button>
        </form>
      ) : null}

      <section className="grid gap-4 md:grid-cols-4">
        <StatCard label="Cash encaisse" value={mad(cashTotal)} delta="+ session test" />
        <StatCard label="Solde proprietaire net" value={mad(ownerBalance)} />
        <StatCard label="Commission a payer" value={mad(remainingCommission)} />
        <StatCard label="Demandes" value={String(bookings.length)} />
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="rounded-lg border border-ink/10 bg-white p-5 dark:border-white/10 dark:bg-white/10">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">Demandes recentes</h2>
            <CalendarCheck size={18} className="text-clay" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="text-ink/50 dark:text-linen/50">
                <tr><th className="py-3">ID</th><th>Client</th><th>WhatsApp</th><th>Maison</th><th>Statut</th><th>Total cash</th><th>Commission</th><th>Action</th></tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id} className="border-t border-ink/10 dark:border-white/10">
                    <td className="py-4 font-medium">{booking.id}</td>
                    <td>{booking.guest}</td>
                    <td>{booking.phone}</td>
                    <td>{booking.listing}</td>
                    <td><span className="rounded-full bg-linen px-3 py-1 text-xs dark:bg-white/10">{booking.status}</span></td>
                    <td>{mad(booking.total)}</td>
                    <td>{mad(booking.commission)}</td>
                    <td className="flex gap-2 py-3">
                      <button title="Accepter" onClick={() => updateStatus(booking.id, "Acceptee")} className="grid h-8 w-8 place-items-center rounded-full bg-mint text-white"><Check size={15} /></button>
                      <button title="Refuser" onClick={() => updateStatus(booking.id, "Refusee")} className="grid h-8 w-8 place-items-center rounded-full bg-clay text-white"><X size={15} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-lg border border-ink/10 bg-white p-5 dark:border-white/10 dark:bg-white/10">
            <h2 className="mb-4 font-semibold">Gestion rapide</h2>
            <button className="mb-2 flex w-full items-center gap-3 rounded-lg border border-ink/10 px-4 py-3 text-left text-sm transition hover:bg-linen dark:border-white/10 dark:hover:bg-white/10">
              <Home size={18} className="text-clay" /> Modifier mes maisons
            </button>
            <button className="mb-2 flex w-full items-center gap-3 rounded-lg border border-ink/10 px-4 py-3 text-left text-sm transition hover:bg-linen dark:border-white/10 dark:hover:bg-white/10">
              <ImagePlus size={18} className="text-clay" /> Telecharger des photos
            </button>
            <button className="mb-2 flex w-full items-center gap-3 rounded-lg border border-ink/10 px-4 py-3 text-left text-sm transition hover:bg-linen dark:border-white/10 dark:hover:bg-white/10">
              <WalletCards size={18} className="text-clay" /> Solde net: {mad(ownerBalance)}
            </button>
            <button onClick={() => setCommissionPaid(commissionDue)} className="flex w-full items-center gap-3 rounded-lg border border-ink/10 px-4 py-3 text-left text-sm transition hover:bg-linen dark:border-white/10 dark:hover:bg-white/10">
              <ReceiptText size={18} className="text-clay" /> Marquer commission payee
            </button>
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
