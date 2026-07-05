"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <button
      aria-label="Basculer le mode sombre"
      title="Mode sombre"
      onClick={() => setDark((value) => !value)}
      className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-white text-ink shadow-sm transition hover:scale-105 dark:border-white/10 dark:bg-white/10 dark:text-linen"
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
