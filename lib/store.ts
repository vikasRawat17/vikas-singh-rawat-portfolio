import { create } from "zustand";

interface PortfolioStore {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const usePortfolioStore = create<PortfolioStore>((set) => ({
  activeSection: "hero",
  setActiveSection: (activeSection) => set({ activeSection }),
}));
