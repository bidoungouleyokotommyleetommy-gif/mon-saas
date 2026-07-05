import { listings } from "@/lib/mock-data";
import { mad } from "@/lib/format";
import { CalendarDays, Heart, Share2, ShieldCheck, Star, Users } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";

export default async function ListingDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const listing = listings.find((item) => item.id === id);
  if (!listing) notFound();

  const nights = 3;
  const total = listing.price * nights;
  const commission = total * 0.15;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">{listing.title}</h1>
          <p className="mt-1 flex items-center gap-2 text-sm text-ink/60 dark:text-linen/60">
            <Star size={16} className="fill-clay text-clay" /> {listing.rating} · {listing.city} · {listing.agency}
          </p>
        </div>
        <div className="flex gap-2">
          <button className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-white dark:border-white/10 dark:bg-white/10" title="Partager"><Share2 size={18} /></button>
          <button className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-white dark:border-white/10 dark:bg-white/10" title="Favoris"><Heart size={18} /></button>
        </div>
      </div>

      <section className="grid gap-3 overflow-hidden rounded-lg md:grid-cols-[2fr_1fr]">
        <div className="relative min-h-[420px]">
          <Image src={listing.image} alt={listing.title} fill className="object-cover" priority />
        </div>
        <div className="grid gap-3">
          {[1, 2].map((item) => (
            <div key={item} className="relative min-h-[200px]">
              <Image src={listing.image} alt="" fill className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      <section className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <div className="grid gap-3 sm:grid-cols-3">
            <Info icon={<Users size={18} />} label={`${listing.guests} voyageurs`} />
            <Info icon={<CalendarDays size={18} />} label="Disponibilites ouvertes" />
            <Info icon={<ShieldCheck size={18} />} label="Agence verifiee" />
          </div>
          <p className="text-ink/70 dark:text-linen/70">
            Maison publiee par un proprietaire. Apres votre demande, le proprietaire confirme la disponibilite, puis notre equipe vous contacte sur WhatsApp pour organiser l'arrivee et le paiement cash.
          </p>
          <div className="flex flex-wrap gap-2">
            {listing.amenities.map((item) => (
              <span key={item} className="rounded-full bg-linen px-4 py-2 text-sm dark:bg-white/10">{item}</span>
            ))}
          </div>
        </div>
        <aside className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-white/10">
          <p className="text-xl font-semibold">{mad(listing.price)} <span className="text-sm font-normal text-ink/60 dark:text-linen/60">/ nuit</span></p>
          <div className="mt-5 grid grid-cols-2 overflow-hidden rounded-lg border border-ink/10 text-sm dark:border-white/10">
            <div className="p-3"><span className="block text-xs text-ink/50">Arrivee</span>12 aout</div>
            <div className="border-l border-ink/10 p-3 dark:border-white/10"><span className="block text-xs text-ink/50">Depart</span>15 aout</div>
            <div className="col-span-2 border-t border-ink/10 p-3 dark:border-white/10"><span className="block text-xs text-ink/50">Voyageurs</span>4 personnes</div>
          </div>
          <button className="mt-4 w-full rounded-full bg-clay px-5 py-3 font-semibold text-white transition hover:bg-ink">Demander la disponibilite</button>
          <dl className="mt-5 space-y-3 text-sm">
            <Line label={`${mad(listing.price)} x ${nights} nuits`} value={mad(total)} />
            <Line label="Commission proprietaire 15%" value={mad(commission)} />
            <Line label="Net proprietaire" value={mad(total - commission)} strong />
            <Line label="Paiement client" value="Cash a l'arrivee" />
          </dl>
        </aside>
      </section>
    </main>
  );
}

function Info({ icon, label }: { icon: React.ReactNode; label: string }) {
  return <div className="flex items-center gap-3 rounded-lg border border-ink/10 bg-white p-4 dark:border-white/10 dark:bg-white/10">{icon}<span className="text-sm font-medium">{label}</span></div>;
}

function Line({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return <div className={`flex justify-between border-t border-ink/10 pt-3 dark:border-white/10 ${strong ? "font-semibold" : ""}`}><dt>{label}</dt><dd>{value}</dd></div>;
}
