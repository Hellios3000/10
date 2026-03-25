'use client';
import { create } from 'zustand';

type ServiceState = {
  area: number;
  serviceType: 'regular' | 'general' | 'after-repair';
  setArea: (area: number) => void;
  setServiceType: (type: 'regular' | 'general' | 'after-repair') => void;
  calculateTotal: () => number;
};

export const useCart = create<ServiceState>((set, get) => ({
  area: 40,
  serviceType: 'regular',
  setArea: (area) => set({ area }),
  setServiceType: (serviceType) => set({ serviceType }),
  calculateTotal: () => {
    const { area, serviceType } = get();
    let basePrice = 45;
    if (serviceType === 'general') basePrice = 85;
    if (serviceType === 'after-repair') basePrice = 120;
    return area * basePrice;
  },
}));