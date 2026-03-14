import type { Deal } from '../../types';
import Tag from '../ui/Tag';

interface DealCardProps {
  deal: Deal;
}

export default function DealCard({ deal }: DealCardProps) {
  return (
    <div className="bg-white rounded-card p-3 mb-3 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          {/* Platform badge */}
          <div className="flex items-center gap-2 mb-1">
            <span
              className="text-[10px] font-bold px-1.5 py-0.5 rounded"
              style={{ backgroundColor: deal.imageColor, color: '#1F2329' }}
            >
              {deal.platform}
            </span>
            <h4 className="text-sm font-bold text-text-main truncate">{deal.title}</h4>
          </div>

          {/* Discount */}
          <p className="text-base font-bold text-primary-hover mb-1">{deal.discount}</p>

          {/* Scope */}
          <p className="text-xs text-text-secondary mb-2">{deal.scope}</p>

          {/* Tags */}
          <div className="flex gap-1.5 flex-wrap">
            {deal.tags.map((tag) => (
              <Tag key={tag} label={tag} size="sm" variant="subtle" />
            ))}
          </div>
        </div>

        {/* CTA */}
        <button className="flex-shrink-0 px-3 py-1.5 bg-primary text-text-main text-xs font-medium rounded-tag hover:bg-primary-hover transition-colors mt-1">
          {deal.ctaText}
        </button>
      </div>
    </div>
  );
}
