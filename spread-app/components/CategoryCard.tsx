'use client';

import type { Cat } from '@/lib/categories';
import type { CategoryData } from '@/types';

interface Props {
  cat: Cat;
  data: CategoryData;
  showClaimBtn: boolean;
  onClaim?: () => void;
}

export function CategoryCard({ cat, data, showClaimBtn, onClaim }: Props) {
  const claimed = data.items.length;
  const target  = data.target;
  const pct     = target > 0 ? Math.min(100, (claimed / target) * 100) : 0;
  const isFull  = claimed >= target;

  const fillCls = isFull ? 'full' : pct > 0 ? 'partial' : 'empty';
  const bdgCls  = isFull ? 'badge-full' : pct > 0 ? 'badge-partial' : 'badge-empty';
  const bdgTxt  = isFull ? '✓ Full' : `${claimed}/${target}`;
  const barW    = isFull ? 100 : Math.max(pct, pct > 0 ? 4 : 0);

  return (
    <div className="cat-card">
      <div className="cat-card-header">
        <div className="cat-card-title">{cat.emoji} {cat.label}</div>
        <span className={`badge ${bdgCls}`}>{bdgTxt}</span>
      </div>

      <div className="progress-bar">
        <div className={`progress-fill ${fillCls}`} style={{ width: `${barW}%` }} />
      </div>

      {data.items.length > 0 && (
        <div className="dish-list">
          {data.items.map((item) => (
            <div key={item.id} className="dish-item">
              <div className="dish-dot" />
              <span className="dish-name">{item.dish}</span>
              <span className="dish-by">by {item.contributor}</span>
            </div>
          ))}
        </div>
      )}

      {!isFull && target > 0 && (
        <div className="need-more">
          Still need {target - claimed} more{' '}
          {target - claimed === 1 ? cat.singular.toLowerCase() : cat.label.toLowerCase()}
        </div>
      )}

      {showClaimBtn && (
        isFull
          ? <button className="claim-btn full-cat" disabled>✓ All covered</button>
          : <button className="claim-btn" onClick={onClaim}>+ Bring {cat.singular}</button>
      )}
    </div>
  );
}
