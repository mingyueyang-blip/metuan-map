import { MapPin, Star } from 'lucide-react';
import type { Restaurant } from '../../types';

interface RankCardProps {
  rank: number;
  restaurant: Restaurant;
  reason: string;
  onClick: () => void;
}

export default function RankCard({ rank, restaurant, reason, onClick }: RankCardProps) {
  const rankColor = rank <= 3 ? 'text-primary-hover font-bold' : 'text-text-secondary';

  return (
    <div
      className="flex items-center gap-3 py-3 border-b border-border/50 last:border-b-0 cursor-pointer active:bg-gray-50 transition-colors"
      onClick={onClick}
    >
      {/* Rank number */}
      <span className={`w-6 text-center text-sm ${rankColor}`}>
        {rank}
      </span>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-text-main truncate">{restaurant.name}</h4>
          <span className="text-sm font-bold text-primary-hover whitespace-nowrap">¥{restaurant.avgPrice}</span>
        </div>
        <div className="flex items-center gap-3 mt-0.5 text-xs text-text-secondary">
          <span className="flex items-center gap-0.5">
            <Star size={10} className="fill-primary text-primary" />
            {restaurant.rating}
          </span>
          <span className="flex items-center gap-0.5">
            <MapPin size={10} />
            {restaurant.walkTime}分钟
          </span>
          <span className="text-primary-hover/80">{reason}</span>
        </div>
      </div>
    </div>
  );
}
