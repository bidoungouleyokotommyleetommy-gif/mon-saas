import { ListingCard } from "@/components/listing-card";
import { MapPanel } from "@/components/map-panel";
import { SearchBar } from "@/components/search-bar";
import { listings } from "@/lib/mock-data";
import { Building2, CreditCard, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="animate-rise grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm text-ink/70 shadow-sm dark:border-white/10 dark:bg-white/10 dark:text-linen/70">
            <Sparkles size={16} className="text-clay" />
            Commission proprietaire 15% calculee automatiquement
          </div>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
            Trouvez une maison journaliere validee par son proprietaire.
          </h1>
          <SearchBar />
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { icon: Building2, label: "Proprietaires", value: "128 inscrits" },
              { icon: CreditCard, label: "Paiement", value: "Cash a l'arrivee" },
              { icon: Sparkles, label: "Commission", value: "15% proprietaire" }
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 rounded-lg border border-ink/10 bg-white p-4 dark:border-white/10 dark:bg-white/10">
                <item.icon size={18} className="text-clay" />
                <span><span className="block text-xs text-ink/50 dark:text-linen/50">{item.label}</span><strong className="text-sm">{item.value}</strong></span>
              </div>
            ))}
          </div>
        </div>
        <MapPanel />
      </section>

      <section className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {listings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </section>
    </main>
  );
}
