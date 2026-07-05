import { MapPin } from "lucide-react";

export function MapPanel() {
  const pins = [
    { left: "28%", top: "42%", price: "980" },
    { left: "53%", top: "34%", price: "1 250" },
    { left: "64%", top: "56%", price: "1 800" }
  ];

  return (
    <section className="relative min-h-[420px] overflow-hidden rounded-lg border border-ink/10 bg-[#e7efe8] dark:border-white/10 dark:bg-[#17211f]">
      <div className="absolute inset-0 opacity-70 [background-image:linear-gradient(90deg,rgba(17,24,39,.12)_1px,transparent_1px),linear-gradient(rgba(17,24,39,.12)_1px,transparent_1px)] [background-size:42px_42px]" />
      <div className="absolute left-8 top-8 rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-soft dark:bg-ink">
        Carte interactive
      </div>
      {pins.map((pin) => (
        <button key={pin.price} className="absolute flex items-center gap-1 rounded-full bg-white px-3 py-2 text-xs font-bold text-ink shadow-soft transition hover:scale-110" style={{ left: pin.left, top: pin.top }}>
          <MapPin size={14} className="text-clay" />
          {pin.price} MAD
        </button>
      ))}
    </section>
  );
}
