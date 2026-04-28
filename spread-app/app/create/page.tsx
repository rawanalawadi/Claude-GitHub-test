'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { CATS, DEFAULT_COUNTS } from '@/lib/categories';
import { genId, getEvents, saveEvents } from '@/lib/storage';
import { useToast } from '@/components/ToastContext';

export default function CreatePage() {
  const router = useRouter();
  const { showToast } = useToast();

  const [name, setName]     = useState('');
  const [date, setDate]     = useState(todayISO());
  const [host, setHost]     = useState('');
  const [counts, setCounts] = useState({ ...DEFAULT_COUNTS });

  function delta(catId: string, d: number) {
    setCounts((prev) => ({
      ...prev,
      [catId]: Math.max(0, Math.min(20, (prev[catId as keyof typeof prev] ?? 0) + d)),
    }));
  }

  function handleCreate() {
    if (!name.trim()) { showToast('Please enter an event name'); return; }
    if (!host.trim()) { showToast('Please enter your name'); return; }

    const id = genId();
    const event = {
      id,
      name:      name.trim(),
      host:      host.trim(),
      date:      date || null,
      createdAt: new Date().toISOString(),
      categories: Object.fromEntries(
        CATS.map((c) => [c.id, { target: counts[c.id], items: [] }])
      ),
    };

    const db = getEvents();
    db[id] = event;
    saveEvents(db);
    router.push(`/host/${id}`);
  }

  return (
    <div className="page">
      <div className="page-header">
        <Link href="/" className="back-btn">←</Link>
        <span style={{ fontWeight: 700, color: 'var(--muted)', fontSize: 13, letterSpacing: '.04em' }}>
          NEW EVENT
        </span>
        <div style={{ width: 36 }} />
      </div>

      <div className="screen-title">Plan your gathering</div>
      <div className="screen-subtitle">Set up in under a minute — no signup needed.</div>

      <div className="input-group">
        <label>Event Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Summer BBQ, Holiday Dinner, Game Night…"
          maxLength={60}
        />
      </div>

      <div className="input-group">
        <label>Date</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>

      <div className="input-group">
        <label>Your Name (Host)</label>
        <input
          type="text"
          value={host}
          onChange={(e) => setHost(e.target.value)}
          placeholder="e.g. Alex"
          maxLength={40}
        />
      </div>

      <div className="section-label" style={{ marginTop: 8 }}>
        How many dishes do you need per category?
      </div>

      <div className="category-section">
        {CATS.map((cat) => (
          <div key={cat.id} className="category-row">
            <div className="cat-emoji">{cat.emoji}</div>
            <div className="cat-name">{cat.label}</div>
            <div className="counter-wrap">
              <button className="counter-btn" onClick={() => delta(cat.id, -1)}>−</button>
              <div className="counter-val">{counts[cat.id]}</div>
              <button className="counter-btn" onClick={() => delta(cat.id,  1)}>+</button>
            </div>
          </div>
        ))}
      </div>

      <button className="btn btn-primary" onClick={handleCreate}>
        Create Event &amp; Get Link →
      </button>
    </div>
  );
}

function todayISO() {
  const t = new Date();
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
}
