import { Building2, CalendarDays, LayoutDashboard, Search } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

export function AppShell({ children }: { children: React.ReactNode }) {
  const nav = [
    { href: "/", label: "Explorer", icon: Search },
    { href: "/agency", label: "Proprietaire", icon: Building2 },
    { href: "/account", label: "Historique", icon: CalendarDays }
  ];

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-[#fbfaf8]/90 backdrop-blur-xl dark:border-white/10 dark:bg-[#0f1218]/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3 font-semibold">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-clay text-white"><LayoutDashboard size={18} /></span>
            <span>StayAgency</span>
          </Link>
          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="flex h-10 items-center gap-2 rounded-full px-4 text-sm text-ink/70 transition hover:bg-ink/5 hover:text-ink dark:text-linen/70 dark:hover:bg-white/10 dark:hover:text-white">
                <item.icon size={16} />
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/login" className="hidden rounded-full bg-ink px-5 py-2 text-sm font-medium text-white transition hover:bg-clay dark:bg-linen dark:text-ink sm:inline-flex">
              Connexion
            </Link>
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}
