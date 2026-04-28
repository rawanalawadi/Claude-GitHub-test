export const CATS = [
  { id: 'appetizers', label: 'Appetizers', emoji: '🥗', singular: 'Appetizer' },
  { id: 'mains',      label: 'Mains',      emoji: '🍲', singular: 'Main'       },
  { id: 'sides',      label: 'Sides',      emoji: '🥙', singular: 'Side'       },
  { id: 'desserts',   label: 'Desserts',   emoji: '🍰', singular: 'Dessert'    },
  { id: 'drinks',     label: 'Drinks',     emoji: '🥤', singular: 'Drink'      },
] as const;

export type Cat = (typeof CATS)[number];
export type CatId = Cat['id'];

export const DEFAULT_COUNTS: Record<CatId, number> = {
  appetizers: 2,
  mains:      2,
  sides:      3,
  desserts:   2,
  drinks:     2,
};
