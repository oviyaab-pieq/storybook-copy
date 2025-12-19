import { create } from 'zustand';

// CostData store copy from hospitality repo:
type CostData = {
  period: string;
  foodCost: number;
  laborCost: number;
  otherCost: number;
};

const defaultCostData = [
  { period: 'P1', foodCost: 160000, laborCost: 210000, otherCost: 170000 },
  { period: 'P2', foodCost: 165000, laborCost: 220000, otherCost: 175000 },
  { period: 'P3', foodCost: 180000, laborCost: 230000, otherCost: 180000 },
  { period: 'P4', foodCost: 178000, laborCost: 225000, otherCost: 185000 },
  { period: 'P5', foodCost: 177500, laborCost: 240000, otherCost: 190000 },
];

type CostDataStore = {
  data: CostData[];
  setData: (data: CostData[]) => void;
};

export const useCostData = create<CostDataStore>((set) => ({
  data: defaultCostData,
  setData: (data) => set({ data }),
}));

