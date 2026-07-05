import { bookings } from "@/lib/mock-data";
import { mad } from "@/lib/format";
import { CalendarDays, Heart, Star } from "lucide-react";

export default function AccountPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold">Reservations et favoris</h1>
      <section className="mt-6 grid gap-4">
        {bookings.map((booking) => (
          <article key={booking.id} className="grid gap-4 rounded-lg border border-ink/10 bg-white p-5 dark:border-white/10 dark:bg-white/10 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-sm text-ink/50 dark:text-linen/50">{booking.id}</p>
              <h2 className="font-semibold">{booking.listing}</h2>
              <p className="mt-2 flex flex-wrap gap-3 text-sm text-ink/60 dark:text-linen/60">
                <span className="inline-flex items-center gap-1"><CalendarDays size={15} /> 12-15 aout</span>
                <span className="inline-flex items-center gap-1"><Star size={15} /> Avis disponible apres sejour</span>
                <span className="inline-flex items-center gap-1"><Heart size={15} /> Favori</span>
              </p>
            </div>
            <div className="text-left md:text-right">
              <span className="rounded-full bg-linen px-3 py-1 text-xs dark:bg-white/10">{booking.status}</span>
              <p className="mt-2 font-semibold">{mad(booking.total)}</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
