"use client";

import { useEffect } from "react";

export function ThemeSync() {
  useEffect(() => {
    document.documentElement.classList.remove("dark");
    window.localStorage.setItem("dashboard-theme", "light");
  }, []);

  return null;
}
