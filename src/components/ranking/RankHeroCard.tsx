import type { Restaurant } from '../../types';
import CategoryPlaceholder from '../CategoryPlaceholder';
import { Star, Trophy } from 'lucide-react';

interface RankHeroCardProps {
  restaurant: Restaurant;
  reason: string;
  rankName: string;
  onClick: () => void;
}

export default function RankHeroCard({ restaurant, reason, rankName, onClick }: RankHeroCardProps) {
  return (
    <div
      className="mx-4 mb-3 p-4 bg-gradient-to-r from-primary-soft to-white rounded-card shadow-sm cursor-pointer active:scale-[0.99] transition-transform"
      onClick={onClick}
    >
      <div className="flex items-center gap-1 mb-2 text-xs text-primary-hover font-bold">
        <Trophy size={14} />
        {rankName} · 第1名
      </div>
      <div className="flex gap-3">
        <CategoryPlaceholder category={restaurant.category} size="sm" />
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-bold text-text-main truncate">{restaurant.name}</h3>
          <div className="flex items-center gap-2 mt-1 text-sm">
            <Star size={12} className="text-primary-hover fill-primary" />
            <span className="font-bold text-text-main">{restaurant.rating}</span>
            <span className="text-text-secondary">¥{restaurant.avgPrice}/人</span>
            <span className="text-text-secondary">{restaurant.walkTime}分钟</span>
          </div>
          <p className="mt-1 text-xs text-primary-hover">{reason}</p>
        </div>
      </div>
    </div>
  );
}
