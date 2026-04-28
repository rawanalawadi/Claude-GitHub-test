export interface DishItem {
  id: string;
  contributor: string;
  dish: string;
  claimedAt: string;
}

export interface CategoryData {
  target: number;
  items: DishItem[];
}

export interface SpreadEvent {
  id: string;
  name: string;
  host: string;
  date: string | null;
  createdAt: string;
  categories: Record<string, CategoryData>;
}
