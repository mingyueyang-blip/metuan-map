import { useState } from 'react';
import type { Restaurant, SelectedFilters } from '../../types';
import { gachaCuisines } from '../../data/gacha';
import { scenes } from '../../data/scenes';
import QuickChips from './QuickChips';
import RestaurantCard from '../RestaurantCard';
import EmptyState from '../EmptyState';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface ResultSheetProps {
  restaurants: Restaurant[];
  resultCount: number;
  selectedScene: string | null;
  gachaCuisineId: string | null;
  onClearGacha: () => void;
  selectedFilters: SelectedFilters;
  onFilterChange: (filters: SelectedFilters) => void;
  highlightedId: string | null;
  onCardClick: (restaurant: Restaurant) => void;
  onReset: () => void;
}

export default function ResultSheet({
  restaurants,
  resultCount,
  selectedScene,
  gachaCuisineId,
  onClearGacha,
  selectedFilters,
  onFilterChange,
  highlightedId,
  onCardClick,
  onReset,
}: ResultSheetProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const sceneName = selectedScene ? scenes.find((s) => s.id === selectedScene)?.name : null;
  const gachaName = gachaCuisineId
    ? gachaCuisines.find((g) => g.id === gachaCuisineId)?.name
    : null;

  const previewCount = 3;
  const displayRestaurants = isExpanded ? restaurants : restaurants.slice(0, previewCount);
  const hasMore = restaurants.length > previewCount;

  return (
    <div className="bg-white rounded-t-[20px] -mt-3 relative z-10 pt-3 pb-20">
      {/* Drag bar (decorative, not functional per constraint 2) */}
      <div className="flex justify-center pb-2">
        <div className="w-10 h-1 bg-gray-200 rounded-full" />
      </div>

      {/* Quick chips */}
      <QuickChips selectedFilters={selectedFilters} onFilterChange={onFilterChange} />

      {/* Summary bar */}
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-2 text-sm">
          <span className="font-bold text-text-main">{resultCount}家</span>
          {sceneName && (
            <span className="text-xs text-primary-hover bg-primary-soft px-2 py-0.5 rounded-tag">
              {sceneName}
            </span>
          )}
          {gachaName && (
            <span className="text-xs text-primary-hover bg-primary-soft px-2 py-0.5 rounded-tag flex items-center gap-1">
              {gachaName}
              <button onClick={onClearGacha} className="text-text-secondary hover:text-text-main">×</button>
            </span>
          )}
        </div>
        <span className="text-xs text-text-secondary">按推荐排序</span>
      </div>

      {/* Restaurant cards */}
      {resultCount > 0 ? (
        <>
          {displayRestaurants.map((r) => (
            <RestaurantCard
              key={r.id}
              restaurant={r}
              isHighlighted={r.id === highlightedId}
              onClick={() => onCardClick(r)}
            />
          ))}

          {/* Expand / Collapse button (constraint 2) */}
          {hasMore && (
            <div className="flex justify-center py-3">
              <button
                className="flex items-center gap-1 px-4 py-2 text-sm text-text-secondary bg-gray-50 rounded-tag hover:bg-gray-100 transition-colors"
                onClick={() => setIsExpanded(!isExpanded)}
              >
                {isExpanded ? (
                  <>
                    收起 <ChevronUp size={14} />
                  </>
                ) : (
                  <>
                    查看全部{resultCount}家 <ChevronDown size={14} />
                  </>
                )}
              </button>
            </div>
          )}
        </>
      ) : (
        <EmptyState onReset={onReset} />
      )}
    </div>
  );
}
