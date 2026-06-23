"use client";

import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

function getInitialTheme() {
  if (typeof window === "undefined") return "light";
  const stored = window.localStorage.getItem("shop-theme");
  if (stored === "dark" || stored === "light") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function ThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("shop-theme", theme);
  }, [theme]);

  return (
    <Button
      variant="secondary"
      onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
      className="mt-4 w-full"
    >
      {theme === "dark" ? "Switch to Light" : "Switch to Dark"}
    </Button>
  );
}
