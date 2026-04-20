import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Car } from "../data/cars";
import { cars } from "../data/cars";

type SubscriptionTerm = 6 | 12;

type GarageState = {
  activeCarId: string;
  subscriptionTerm: SubscriptionTerm;
  startDate: string;
  monthlyKmAllowance: number;
  kmUsedThisMonth: number;
  totalKmDriven: number;

  setActiveCar: (id: string) => void;
  setSubscriptionTerm: (t: SubscriptionTerm) => void;
  resetDemo: () => void;
};

const defaultActive = cars[0].id;

export const useGarage = create<GarageState>()(
  persist(
    (set) => ({
      activeCarId: defaultActive,
      subscriptionTerm: 6,
      startDate: "2026-02-01",
      monthlyKmAllowance: 1500,
      kmUsedThisMonth: 847,
      totalKmDriven: 4231,

      setActiveCar: (id) => set({ activeCarId: id }),
      setSubscriptionTerm: (t) => set({ subscriptionTerm: t }),
      resetDemo: () =>
        set({
          activeCarId: defaultActive,
          subscriptionTerm: 6,
          kmUsedThisMonth: 847,
          totalKmDriven: 4231,
        }),
    }),
    { name: "finn-garage-demo" }
  )
);

export const useActiveCar = (): Car => {
  const id = useGarage((s) => s.activeCarId);
  return cars.find((c) => c.id === id) ?? cars[0];
};
