'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useToast } from '@/components/ToastContext';

export default function JoinPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [input, setInput] = useState('');

  function handleJoin() {
    const match = input.match(/([a-z0-9]{4,8})/i);
    if (match) {
      router.push(`/e/${match[1].toLowerCase()}`);
    } else {
      showToast('Please enter a valid link or event code');
    }
  }

  function handleChange(val: string) {
    setInput(val);
    // Auto-navigate when a full spread URL is pasted
    const m = val.match(/\/e\/([a-z0-9]{4,8})/i);
    if (m) setTimeout(() => router.push(`/e/${m[1].toLowerCase()}`), 200);
  }

  return (
    <div className="page">
      <div className="page-header">
        <Link href="/" className="back-btn">←</Link>
        <span style={{ fontWeight: 700, color: 'var(--muted)', fontSize: 13, letterSpacing: '.04em' }}>
          JOIN EVENT
        </span>
        <div style={{ width: 36 }} />
      </div>

      <div className="screen-title">Enter your event link</div>
      <div className="screen-subtitle">Paste the link your host shared with you.</div>

      <div className="input-group">
        <label>Event Link or Code</label>
        <input
          type="text"
          value={input}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="spread.app/e/abc123 or just abc123"
          onKeyDown={(e) => e.key === 'Enter' && handleJoin()}
          autoFocus
        />
      </div>

      <button className="btn btn-primary" onClick={handleJoin}>Open Event →</button>

      <div className="divider" />
      <p style={{ color: 'var(--muted)', fontSize: 13, textAlign: 'center' }}>
        Or just tap the link your host sent you — it opens right here.
      </p>
    </div>
  );
}
