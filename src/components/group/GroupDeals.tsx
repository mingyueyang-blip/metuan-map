import { Ticket } from 'lucide-react';
import { deals } from '../../data/deals';

interface GroupDealsProps {
  preferRideCoupon: boolean;
  preferGroupDeal: boolean;
}

export default function GroupDeals({ preferRideCoupon, preferGroupDeal }: GroupDealsProps) {
  // Filter relevant deals
  const relevantDeals = deals.filter((d) => {
    if (d.groupCompatible) return true;
    if (preferRideCoupon && d.platform === '滴滴') return true;
    if (preferGroupDeal && d.tags.includes('聚餐')) return true;
    return false;
  });

  if (relevantDeals.length === 0) return null;

  return (
    <div>
      <div className="flex items-center gap-1.5 mb-2">
        <Ticket size={14} className="text-primary-hover" />
        <h4 className="text-sm font-bold text-text-main">推荐优惠</h4>
      </div>
      <div className="space-y-1.5">
        {relevantDeals.map((deal) => (
          <div
            key={deal.id}
            className="flex items-center justify-between p-2.5 bg-primary-soft/30 rounded-card"
          >
            <div className="flex-1 min-w-0">
              <span className="text-sm font-medium text-text-main">{deal.title}</span>
              <span className="text-xs text-primary-hover ml-2">{deal.discount}</span>
            </div>
            <button className="flex-shrink-0 px-3 py-1 bg-primary text-text-main text-xs font-medium rounded-tag">
              {deal.ctaText}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
