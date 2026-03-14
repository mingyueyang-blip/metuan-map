import { MapPin, Clock, Gift } from 'lucide-react';
import type { Restaurant } from '../types';
import CategoryPlaceholder from './CategoryPlaceholder';
import Tag from './ui/Tag';

interface RestaurantCardProps {
  restaurant: Restaurant;
  isHighlighted?: boolean;
  onClick: () => void;
}

export default function RestaurantCard({ restaurant, isHighlighted = false, onClick }: RestaurantCardProps) {
  return (
    <div
      id={`card-${restaurant.id}`}
      className={`mx-4 mb-3 bg-card-bg rounded-card p-3 flex gap-3 transition-all duration-300 cursor-pointer active:scale-[0.99] ${
        isHighlighted
          ? 'ring-2 ring-primary shadow-md'
          : 'shadow-sm hover:shadow-md'
      }`}
      onClick={onClick}
    >
      {/* Left: Category placeholder */}
      <CategoryPlaceholder category={restaurant.category} />

      {/* Right: Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h4 className="text-sm font-bold text-text-main truncate">{restaurant.name}</h4>
          <span className="text-sm font-bold text-primary-hover whitespace-nowrap">¥{restaurant.avgPrice}</span>
        </div>

        <div className="flex items-center gap-3 mt-1 text-xs text-text-secondary">
          <span>{restaurant.category}</span>
          <span className="flex items-center gap-0.5">
            <MapPin size={10} />
            {restaurant.walkTime}分钟
          </span>
          <span className="flex items-center gap-0.5">
            <Clock size={10} />
            {restaurant.hours.split('-')[1] || restaurant.hours}
          </span>
        </div>

        <p className="mt-1.5 text-xs text-text-secondary line-clamp-1">{restaurant.recommendation}</p>

        <div className="flex items-center gap-1.5 mt-2 flex-wrap">
          {restaurant.tags.slice(0, 3).map((tag) => (
            <Tag key={tag} label={tag} size="sm" variant="subtle" />
          ))}
        </div>

        {restaurant.benefits && (
          <div className="flex items-center gap-1 mt-1.5 text-[11px] text-success">
            <Gift size={10} />
            {restaurant.benefits}
          </div>
        )}
      </div>
    </div>
  );
}
