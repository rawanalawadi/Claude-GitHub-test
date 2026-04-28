import type { SpreadEvent } from '@/types';

const KEY = 'spread_v1';

export type EventsDB = Record<string, SpreadEvent>;

export function getEvents(): EventsDB {
  if (typeof window === 'undefined') return {};
  try { return JSON.parse(localStorage.getItem(KEY) ?? '{}'); }
  catch { return {}; }
}

export function saveEvents(events: EventsDB): void {
  localStorage.setItem(KEY, JSON.stringify(events));
}

export function getEvent(id: string): SpreadEvent | null {
  return getEvents()[id] ?? null;
}

export function genId(): string {
  return Math.random().toString(36).slice(2, 8);
}

export function formatDate(d: string | null): string {
  if (!d) return '';
  try {
    return new Date(d + 'T12:00:00').toLocaleDateString('en-US', {
      weekday: 'long', month: 'long', day: 'numeric',
    });
  } catch { return d; }
}
