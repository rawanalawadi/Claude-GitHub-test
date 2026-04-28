'use client';

import Link from 'next/link';
import { use, useCallback, useEffect, useState } from 'react';
import { CATS } from '@/lib/categories';
import { formatDate, genId, getEvent, getEvents, saveEvents } from '@/lib/storage';
import { CategoryCard } from '@/components/CategoryCard';
import { ClaimModal } from '@/components/ClaimModal';
import { useToast } from '@/components/ToastContext';
import type { SpreadEvent } from '@/types';

export default function GuestPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { showToast } = useToast();

  const [event, setEvent]             = useState<SpreadEvent | null>(null);
  const [claimingCat, setClaimingCat] = useState<string | null>(null);
  const [notFound, setNotFound]       = useState(false);

  const load = useCallback(() => {
    const ev = getEvent(id);
    if (ev) setEvent(ev);
    else setNotFound(true);
  }, [id]);

  useEffect(() => {
    load();
    const handler = (e: StorageEvent) => { if (e.key === 'spread_v1') load(); };
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, [load]);

  function handleClaim(name: string, dish: string) {
    if (!name) { showToast('Please enter your name'); return; }
    if (!dish) { showToast("What are you bringing?"); return; }
    if (!claimingCat || !event) return;

    const db = getEvents();
    const ev = db[id];
    if (!ev) return;

    const cat = ev.categories[claimingCat];
    if (!cat || cat.items.length >= cat.target) {
      showToast('This category is already full!');
      setClaimingCat(null);
      return;
    }

    cat.items.push({ id: genId(), contributor: name, dish, claimedAt: new Date().toISOString() });
    saveEvents(db);
    setClaimingCat(null);
    showToast("🎉 You're on the list!");
    load();
  }

  if (notFound) {
    return (
      <div className="page">
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <div className="empty-title">Event not found</div>
          <div className="empty-text">
            This link may be expired or incorrect. Ask your host for a new one.
          </div>
          <Link href="/" className="btn btn-primary" style={{ maxWidth: 200, margin: '0 auto' }}>
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  if (!event) return null;

  const dateStr  = formatDate(event.date);
  const claimed  = CATS.reduce((s, c) => s + (event.categories[c.id]?.items.length ?? 0), 0);
  const total    = CATS.reduce((s, c) => s + (event.categories[c.id]?.target ?? 0), 0);
  const left     = total - claimed;
  const activeCat = CATS.find((c) => c.id === claimingCat);

  return (
    <>
      <div className="page">
        <div className="event-header">
          <div className="event-header-top">
            <Link href="/" className="header-back">← Home</Link>
            <span className="header-badge">Guest View</span>
          </div>
          <div style={{ opacity: .85, fontSize: 13, marginBottom: 2 }}>You&apos;re invited to</div>
          <div className="event-name-large">{event.name}</div>
          <div className="event-meta-text">
            {dateStr ? `📅 ${dateStr} · ` : ''}Hosted by {event.host}
          </div>
        </div>

        {left > 0 ? (
          <div className="banner banner-info">
            <strong>{left}</strong> dish{left !== 1 ? 'es' : ''} still needed — claim yours below! 🙌
          </div>
        ) : (
          <div className="banner banner-success">
            🎉 Everything&apos;s covered! This is going to be a great spread.
          </div>
        )}

        <div className="section-label">What&apos;s on the Table</div>

        {CATS.filter((c) => (event.categories[c.id]?.target ?? 0) > 0).map((cat) => (
          <CategoryCard
            key={cat.id}
            cat={cat}
            data={event.categories[cat.id] ?? { target: 0, items: [] }}
            showClaimBtn
            onClaim={() => setClaimingCat(cat.id)}
          />
        ))}
      </div>

      <ClaimModal
        isOpen={!!claimingCat}
        singular={activeCat?.singular ?? ''}
        onClose={() => setClaimingCat(null)}
        onSubmit={handleClaim}
      />
    </>
  );
}
