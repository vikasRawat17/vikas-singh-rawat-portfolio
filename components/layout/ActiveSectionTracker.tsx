"use client";

import { useEffect, useCallback } from "react";
import { usePortfolioStore } from "@/lib/store";
import { SECTIONS } from "@/lib/constants";

export function ActiveSectionTracker() {
  const setActiveSection = usePortfolioStore((s) => s.setActiveSection);

  const check = useCallback(() => {
    const mid = window.scrollY + window.innerHeight * 0.4;
    let current: string = SECTIONS[0];
    for (const id of SECTIONS) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= mid) current = id;
    }
    setActiveSection(current);
  }, [setActiveSection]);

  useEffect(() => {
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, [check]);

  return null;
}
