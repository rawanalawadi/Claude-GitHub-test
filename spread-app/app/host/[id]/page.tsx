'use client';

import Link from 'next/link';
import { use, useCallback, useEffect, useState } from 'react';
import { CATS } from '@/lib/categories';
import { formatDate, getEvent, getEvents, saveEvents } from '@/lib/storage';
import { CategoryCard } from '@/components/CategoryCard';
import { useToast } from '@/components/ToastContext';
import type { SpreadEvent } from '@/types';

export default function HostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { showToast } = useToast();
  const [event, setEvent] = useState<SpreadEvent | null>(null);
  const [copied, setCopied] = useState(false);

  const load = useCallback(() => setEvent(getEvent(id)), [id]);

  useEffect(() => {
    load();
    // Keep in sync when guests claim dishes in other tabs
    const handler = (e: StorageEvent) => { if (e.key === 'spread_v1') load(); };
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, [load]);

  if (!event) {
    return (
      <div className="page">
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <div className="empty-title">Event not found</div>
          <div className="empty-text">This event may have been removed.</div>
          <Link href="/" className="btn btn-primary" style={{ maxWidth: 200, margin: '0 auto' }}>
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  const guestUrl  = `${typeof window !== 'undefined' ? window.location.origin : ''}/e/${id}`;
  const dateStr   = formatDate(event.date);
  const claimed   = CATS.reduce((s, c) => s + (event.categories[c.id]?.items.length ?? 0), 0);
  const total     = CATS.reduce((s, c) => s + (event.categories[c.id]?.target ?? 0), 0);
  const guestSet  = new Set(CATS.flatMap((c) => (event.categories[c.id]?.items ?? []).map((i) => i.contributor)));

  function copyLink() {
    navigator.clipboard.writeText(guestUrl).then(() => {
      setCopied(true);
      showToast('Link copied!');
      setTimeout(() => setCopied(false), 2200);
    }).catch(() => showToast('Copy this: ' + guestUrl));
  }

  return (
    <div className="page">
      <div className="event-header">
        <div className="event-header-top">
          <Link href="/" className="header-back">← Home</Link>
          <span className="header-badge">Host View</span>
        </div>
        <div className="event-name-large">{event.name}</div>
        <div className="event-meta-text">
          {dateStr ? `📅 ${dateStr} · ` : ''}Hosted by {event.host}
        </div>
      </div>

      <div className="stats-row">
        <div className="stat-card"><div className="stat-num">{claimed}</div><div className="stat-lbl">Claimed</div></div>
        <div className="stat-card"><div className="stat-num">{total}</div><div className="stat-lbl">Needed</div></div>
        <div className="stat-card"><div className="stat-num">{guestSet.size}</div><div className="stat-lbl">Guests</div></div>
      </div>

      <div className="section-label">Share with Guests</div>
      <div className="share-box">
        <div className="share-url">{guestUrl}</div>
        <button className={`copy-btn${copied ? ' copied' : ''}`} onClick={copyLink}>
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>

      <div className="section-label">Menu Progress</div>
      {CATS.map((cat) => (
        <CategoryCard
          key={cat.id}
          cat={cat}
          data={event.categories[cat.id] ?? { target: 0, items: [] }}
          showClaimBtn={false}
        />
      ))}
    </div>
  );
}
