export interface InventoryStatus {
  isMarketOpen: boolean;
  inventoryLevel: number;
  maxCapacity: number;
  lastUpdated: Date;
}

export interface Ingredient {
  id: string;
  name: string;
  description: string;
  category: 'protein' | 'vegetable' | 'spice' | 'wrapper';
  isGlutenFree: boolean;
  image: string;
  alt: string;
}

export interface TankLiquidState {
  percentage: number;
  color: string;
  isLowStock: boolean;
  isCriticalStock: boolean;
}

export interface MarketStatus {
  isOpen: boolean;
  openingTime: string;
  closingTime: string;
  nextRefillTime: Date;
}