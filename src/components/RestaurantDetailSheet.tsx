import { useState, useMemo } from 'react';
import { Star, MapPin, Clock, ExternalLink, ShoppingBag, Ticket, MessageCircle, Flame, Users } from 'lucide-react';
import type { Restaurant } from '../types';
import { reviews } from '../data/reviews';
import { heatSignals } from '../data/reviews';
import { deals } from '../data/deals';
import BottomSheet from './BottomSheet';
import CategoryPlaceholder from './CategoryPlaceholder';
import Tag from './ui/Tag';

interface RestaurantDetailSheetProps {
  restaurant: Restaurant | null;
  isOpen: boolean;
  onClose: () => void;
  onLaunchGroup?: (restaurantName: string, scene: string) => void;
}

export default function RestaurantDetailSheet({ restaurant, isOpen, onClose, onLaunchGroup }: RestaurantDetailSheetProps) {
  const [toast, setToast] = useState<string | null>(null);

  const restaurantReviews = useMemo(
    () => (restaurant ? reviews.filter((r) => r.restaurantId === restaurant.id) : []),
    [restaurant]
  );

  const heatSignal = useMemo(
    () => (restaurant ? heatSignals.find((h) => h.restaurantId === restaurant.id) : undefined),
    [restaurant]
  );

  const restaurantDeals = useMemo(
    () => (restaurant ? deals.filter((d) => d.restaurantId === restaurant.id) : []),
    [restaurant]
  );

  if (!restaurant) return null;

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} maxHeight="90vh">
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[60] px-4 py-2 bg-text-main/80 text-white text-sm rounded-tag shadow-lg">
          {toast}
        </div>
      )}

      {/* Header */}
      <div className="flex gap-3 mb-3">
        <CategoryPlaceholder category={restaurant.category} size="md" />
        <div className="flex-1">
          <h3 className="text-lg font-bold text-text-main">{restaurant.name}</h3>
          <div className="flex items-center gap-3 mt-1 text-sm text-text-secondary">
            <span>{restaurant.category} · {restaurant.subcategory}</span>
          </div>
          <div className="flex items-center gap-4 mt-1.5 text-sm">
            <span className="font-bold text-primary-hover">¥{restaurant.avgPrice}/人</span>
            <span className="flex items-center gap-1 text-text-secondary">
              <MapPin size={12} /> {restaurant.walkTime}分钟
            </span>
          </div>
        </div>
      </div>

      {/* Rating + Heat signal */}
      <div className="flex items-center gap-3 mb-3 px-3 py-2 bg-primary-soft/40 rounded-card">
        <div className="flex items-center gap-1.5">
          <Star size={16} className="text-primary-hover fill-primary" />
          <span className="text-sm font-bold text-text-main">{restaurant.rating}</span>
          <span className="text-xs text-text-secondary">学生评分</span>
        </div>
        {heatSignal && (
          <div className="flex items-center gap-1 text-xs text-primary-hover font-medium">
            <Flame size={12} />
            {heatSignal.label}
          </div>
        )}
      </div>

      {/* Signature dishes */}
      <div className="mb-3">
        <h4 className="text-sm font-bold text-text-main mb-1.5">招牌菜</h4>
        <div className="flex gap-2 flex-wrap">
          {restaurant.signatureDishes.map((dish) => (
            <Tag key={dish} label={dish} variant="subtle" size="sm" />
          ))}
        </div>
      </div>

      {/* Scene labels */}
      {restaurant.sceneLabels.length > 0 && (
        <div className="mb-3">
          <h4 className="text-sm font-bold text-text-main mb-1.5">适合场景</h4>
          <div className="flex gap-2 flex-wrap">
            {restaurant.sceneLabels.map((label) => (
              <Tag key={label} label={label} variant="recommended" size="sm" />
            ))}
          </div>
        </div>
      )}

      {/* Short reviews */}
      {restaurantReviews.length > 0 && (
        <div className="mb-3">
          <div className="flex items-center gap-1.5 mb-1.5">
            <MessageCircle size={14} className="text-text-secondary" />
            <h4 className="text-sm font-bold text-text-main">同校怎么说</h4>
          </div>
          <div className="space-y-2">
            {restaurantReviews.slice(0, 3).map((review) => (
              <div key={review.id} className="p-2.5 bg-gray-50 rounded-card">
                <p className="text-sm text-text-main">"{review.content}"</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-[11px] text-text-secondary">{review.author}</span>
                  <span className="text-[11px] text-text-secondary">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Hours */}
      <div className="flex items-center gap-2 mb-3 text-sm text-text-secondary">
        <Clock size={14} />
        <span>营业时间：{restaurant.hours}</span>
      </div>

      {/* Available deals */}
      {restaurantDeals.length > 0 && (
        <div className="mb-3">
          <h4 className="text-sm font-bold text-text-main mb-1.5">当前可用优惠</h4>
          {restaurantDeals.map((deal) => (
            <div key={deal.id} className="flex items-center justify-between p-2.5 bg-primary-soft/30 rounded-card mb-1.5">
              <div>
                <span className="text-sm font-medium text-text-main">{deal.title}</span>
                <span className="text-xs text-primary-hover ml-2">{deal.discount}</span>
              </div>
              <button
                className="px-3 py-1 bg-primary text-text-main text-xs font-medium rounded-tag"
                onClick={() => showToast(`即将跳转${deal.platform}`)}
              >
                {deal.ctaText}
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Recommendation */}
      <div className="mb-4 p-3 bg-gray-50 rounded-card">
        <p className="text-sm text-text-main">💡 {restaurant.recommendation}</p>
      </div>

      {/* CTA (constraint 4: transaction priority) */}
      <div className="mt-2 pt-3 border-t border-border">
        <div className="grid grid-cols-3 gap-2 mb-3">
          <button
            className="flex flex-col items-center gap-1 py-2.5 bg-primary text-text-main rounded-card text-xs font-medium hover:bg-primary-hover transition-colors"
            onClick={() => showToast('即将跳转到店铺页面')}
          >
            <ExternalLink size={18} />
            去看看
          </button>
          <button
            className="flex flex-col items-center gap-1 py-2.5 bg-primary text-text-main rounded-card text-xs font-medium hover:bg-primary-hover transition-colors"
            onClick={() => showToast('即将跳转领券页面')}
          >
            <Ticket size={18} />
            领券
          </button>
          <button
            className="flex flex-col items-center gap-1 py-2.5 bg-primary text-text-main rounded-card text-xs font-medium hover:bg-primary-hover transition-colors"
            onClick={() => showToast('即将跳转外卖平台')}
          >
            <ShoppingBag size={18} />
            去外卖
          </button>
        </div>
        <button
          className="w-full flex items-center justify-center gap-2 py-2.5 bg-primary-soft/50 text-text-main rounded-card text-xs font-medium hover:bg-primary-soft transition-colors border border-primary/20"
          onClick={() => {
            if (onLaunchGroup && restaurant) {
              onLaunchGroup(restaurant.name, restaurant.sceneLabels[0] || '');
            } else {
              showToast('即将发起组局');
            }
          }}
        >
          <Users size={14} />
          发起组局 · 约这家
        </button>
      </div>
    </BottomSheet>
  );
}
