import { useSyncExternalStore } from 'react';

export type Fund = {
  id: string;
  shortCode: string;
  title: string;
  subtitle: string;
  nav: string;
  type: string;
  minInvestment: string;
};

export const funds: Fund[] = [
  {
    id: 'fund-1',
    shortCode: 'AF-Avtamata',
    title: 'Автамата Хамтын Нээлттэй ХОС',
    subtitle:
      'Тогтмол орлоготой санхүүгийн хэрэгсэл (дунджаар хөрөнгийн 50%, ихдээ 70%-аар)…',
    nav: 'MNT 100.00',
    type: 'balanced',
    minInvestment: 'MNT 10,000.00',
  },
  {
    id: 'fund-2',
    shortCode: 'MF-MIsheel',
    title: 'MIsheel Real Estate Fund',
    subtitle: 'Balanced fund focused on real estate development and operations.',
    nav: 'MNT 12,686.32',
    type: 'balanced',
    minInvestment: 'MNT 10,000,000',
  },
  {
    id: 'fund-3',
    shortCode: 'GOF-Growth',
    title: 'Growth Opportunities Fund',
    subtitle: 'Diversified growth strategy across Mongolian equities and bonds.',
    nav: 'MNT 8,420.50',
    type: 'growth',
    minInvestment: 'MNT 5,000,000',
  },
];

let currentFund: Fund = funds[0];

const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

export function getCurrentFund() {
  return currentFund;
}

export function setCurrentFund(nextFund: Fund) {
  currentFund = nextFund;
  emit();
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useCurrentFund() {
  return useSyncExternalStore(subscribe, getCurrentFund, getCurrentFund);
}
