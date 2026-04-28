'use client';

import { useEffect, useRef, useState } from 'react';

interface Props {
  isOpen:   boolean;
  singular: string;
  onClose:  () => void;
  onSubmit: (name: string, dish: string) => void;
}

export function ClaimModal({ isOpen, singular, onClose, onSubmit }: Props) {
  const [name, setName] = useState('');
  const [dish, setDish] = useState('');
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setName('');
      setDish('');
      setTimeout(() => nameRef.current?.focus(), 300);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-overlay open"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal">
        <div className="modal-handle" />
        <div className="modal-title">Bring {singular}</div>

        <div className="input-group">
          <label>Your Name</label>
          <input
            ref={nameRef}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Sarah"
            maxLength={40}
          />
        </div>

        <div className="input-group">
          <label>What are you bringing?</label>
          <input
            type="text"
            value={dish}
            onChange={(e) => setDish(e.target.value)}
            placeholder="e.g. Pasta Salad"
            maxLength={60}
            onKeyDown={(e) => e.key === 'Enter' && onSubmit(name.trim(), dish.trim())}
          />
        </div>

        <div className="modal-actions">
          <button className="btn btn-outline btn-sm" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary btn-sm" onClick={() => onSubmit(name.trim(), dish.trim())}>
            Claim it! 🎉
          </button>
        </div>
      </div>
    </div>
  );
}
