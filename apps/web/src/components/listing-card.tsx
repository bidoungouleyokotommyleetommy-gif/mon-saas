import { Heart, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { mad } from "@/lib/format";

interface ListingCardProps {
  listing: {
    id: string;
    title: string;
    city: string;
    price: number;
    guests: number;
    bedrooms: number;
    rating: number;
    agency: string;
    image: string;
    amenities: string[];
  };
}

export function ListingCard({ listing }: ListingCardProps) {
  return (
    <article className="group overflow-hidden rounded-lg border border-ink/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft dark:border-white/10 dark:bg-white/10">
      <Link href={`/listings/${listing.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image src={listing.image} alt={listing.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
          <button aria-label="Ajouter aux favoris" title="Favoris" className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-ink shadow-sm">
            <Heart size={18} />
          </button>
        </div>
        <div className="space-y-3 p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="line-clamp-1 font-semibold">{listing.title}</h3>
              <p className="text-sm text-ink/60 dark:text-linen/60">{listing.city} · {listing.agency}</p>
            </div>
            <span className="flex items-center gap-1 text-sm font-medium"><Star size={15} className="fill-clay text-clay" />{listing.rating}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {listing.amenities.slice(0, 3).map((item) => (
              <span key={item} className="rounded-full bg-linen px-3 py-1 text-xs text-ink/70 dark:bg-white/10 dark:text-linen/70">{item}</span>
            ))}
          </div>
          <p className="text-sm"><strong>{mad(listing.price)}</strong> / nuit · {listing.guests} voyageurs</p>
        </div>
      </Link>
    </article>
  );
}
