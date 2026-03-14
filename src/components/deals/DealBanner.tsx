import type { Deal } from '../../types';
import { Gift } from 'lucide-react';

interface DealBannerProps {
  deal: Deal;
}

export default function DealBanner({ deal }: DealBannerProps) {
  return (
    <div
      className="mx-4 mb-3 p-4 rounded-card shadow-sm cursor-pointer active:scale-[0.99] transition-transform"
      style={{ backgroundColor: deal.imageColor }}
    >
      <div className="flex items-center gap-2 mb-1">
        <Gift size={16} className="text-primary-hover" />
        <span className="text-xs font-bold text-primary-hover">今日推荐</span>
      </div>
      <h3 className="text-base font-bold text-text-main">{deal.title}</h3>
      <p className="text-sm text-text-secondary mt-1">{deal.description}</p>
      <div className="flex items-center justify-between mt-3">
        <span className="text-lg font-bold text-primary-hover">{deal.discount}</span>
        <button className="px-4 py-1.5 bg-primary text-text-main text-sm font-medium rounded-tag hover:bg-primary-hover transition-colors">
          {deal.ctaText}
        </button>
      </div>
    </div>
  );
}
