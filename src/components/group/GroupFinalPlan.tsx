import { MapPin, Star, Ticket, CheckCircle, Map } from 'lucide-react';
import type { Restaurant, GroupDining } from '../../types';
import { useGroupRecommend } from '../../hooks/useGroupRecommend';
import type { RecommendedShop } from '../../hooks/useGroupRecommend';

interface GroupFinalPlanProps {
  group: GroupDining;
  onConfirmShop: (shopId: string) => void;
  onOpenDetail: (restaurant: Restaurant) => void;
}

export default function GroupFinalPlan({ group, onConfirmShop, onOpenDetail }: GroupFinalPlanProps) {
  const recommended = useGroupRecommend(group);
  const confirmedShop = group.confirmedShopId
    ? recommended.find((s) => s.restaurant.id === group.confirmedShopId)
    : null;

  if (recommended.length === 0) {
    return (
      <div className="p-4 bg-gray-50 rounded-card text-center">
        <p className="text-sm text-text-secondary">暂无推荐，等投票结果或更多人加入</p>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        {group.votingResult ? (
          <>
            <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold rounded-tag">
              第2步
            </span>
            <h4 className="text-sm font-bold text-text-main">
              🎯 投票结果「{group.votingResult}」· 推荐店铺
            </h4>
          </>
        ) : (
          <h4 className="text-sm font-bold text-text-main">💡 系统推荐店铺</h4>
        )}
      </div>

      {/* Confirmed banner */}
      {confirmedShop && (
        <div className="mb-3 p-3 bg-green-50 border border-green-200 rounded-card">
          <div className="flex items-center gap-2 mb-1">
            <CheckCircle size={16} className="text-green-600" />
            <span className="text-sm font-bold text-green-800">已确认：{confirmedShop.restaurant.name}</span>
          </div>
          <p className="text-xs text-green-700">
            ¥{confirmedShop.restaurant.avgPrice}/人 · {confirmedShop.restaurant.walkTime}分钟 · {confirmedShop.reason}
          </p>
        </div>
      )}

      {/* Shop cards */}
      <div className="space-y-3">
        {recommended.map((shop) => (
          <ShopCard
            key={shop.restaurant.id}
            shop={shop}
            isConfirmed={group.confirmedShopId === shop.restaurant.id}
            onConfirm={() => onConfirmShop(shop.restaurant.id)}
            onViewMap={() => onOpenDetail(shop.restaurant)}
          />
        ))}
      </div>
    </div>
  );
}

function ShopCard({
  shop,
  isConfirmed,
  onConfirm,
  onViewMap,
}: {
  shop: RecommendedShop;
  isConfirmed: boolean;
  onConfirm: () => void;
  onViewMap: () => void;
}) {
  const r = shop.restaurant;

  return (
    <div
      className={`p-3 rounded-card border transition-all ${
        isConfirmed
          ? 'border-green-300 bg-green-50/50'
          : 'border-border bg-white'
      }`}
    >
      {/* Shop info */}
      <div className="flex items-start justify-between mb-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-text-main">{r.name}</span>
            {isConfirmed && (
              <span className="px-1.5 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold rounded-tag">
                已确认
              </span>
            )}
          </div>
          <div className="flex items-center gap-3 mt-1 text-xs text-text-secondary">
            <span className="flex items-center gap-0.5">
              <Star size={10} className="text-primary-hover" />
              {r.rating}
            </span>
            <span className="text-primary-hover font-medium">¥{r.avgPrice}/人</span>
            <span className="flex items-center gap-0.5">
              <MapPin size={10} />
              {r.walkTime}分钟
            </span>
          </div>
        </div>
      </div>

      {/* Reason */}
      <p className="text-xs text-text-secondary mb-2">💡 {shop.reason}</p>

      {/* Available deals */}
      {shop.availableDeals.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-2">
          {shop.availableDeals.slice(0, 2).map((deal) => (
            <span
              key={deal.id}
              className="flex items-center gap-0.5 px-2 py-0.5 bg-primary-soft/50 text-[11px] text-primary-hover rounded-tag"
            >
              <Ticket size={10} />
              {deal.discount}
            </span>
          ))}
        </div>
      )}

      {/* CTAs */}
      <div className="flex gap-2">
        {!isConfirmed && (
          <button
            className="flex-1 py-2 bg-primary text-text-main text-xs font-medium rounded-card hover:bg-primary-hover transition-colors"
            onClick={onConfirm}
          >
            确认这家
          </button>
        )}
        <button
          className={`flex items-center justify-center gap-1 py-2 text-xs font-medium rounded-card transition-colors ${
            isConfirmed
              ? 'flex-1 bg-primary text-text-main hover:bg-primary-hover'
              : 'px-4 bg-gray-50 text-text-secondary border border-border hover:border-primary/30'
          }`}
          onClick={onViewMap}
        >
          <Map size={12} />
          看地图
        </button>
      </div>
    </div>
  );
}
