import { Calendar, MapPin, Search, SlidersHorizontal, Users } from "lucide-react";

export function SearchBar() {
  const fields = [
    { icon: MapPin, label: "Ville", value: "Marrakech" },
    { icon: Calendar, label: "Dates", value: "12-16 aout" },
    { icon: Users, label: "Voyageurs", value: "4 personnes" },
    { icon: SlidersHorizontal, label: "Filtres", value: "Piscine, Wi-Fi" }
  ];

  return (
    <form className="grid gap-2 rounded-[28px] border border-ink/10 bg-white p-2 shadow-soft dark:border-white/10 dark:bg-white/10 md:grid-cols-[1fr_1fr_1fr_1fr_auto]">
      {fields.map((field) => (
        <label key={field.label} className="flex min-h-16 items-center gap-3 rounded-3xl px-4 transition hover:bg-ink/5 dark:hover:bg-white/10">
          <field.icon className="text-clay" size={18} />
          <span className="min-w-0">
            <span className="block text-xs font-medium text-ink/50 dark:text-linen/50">{field.label}</span>
            <input className="w-full bg-transparent text-sm font-semibold outline-none" defaultValue={field.value} />
          </span>
        </label>
      ))}
      <button className="flex min-h-16 items-center justify-center gap-2 rounded-3xl bg-clay px-6 text-sm font-semibold text-white transition hover:bg-ink">
        <Search size={18} />
        Rechercher
      </button>
    </form>
  );
}
