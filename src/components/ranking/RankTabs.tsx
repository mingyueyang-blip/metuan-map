import { rankMeta } from '../../hooks/useRanking';
import type { RankType } from '../../hooks/useRanking';

interface RankTabsProps {
  current: RankType;
  onChange: (type: RankType) => void;
}

export default function RankTabs({ current, onChange }: RankTabsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto hide-scrollbar px-4 py-3">
      {rankMeta.map((r) => {
        const isActive = current === r.id;
        return (
          <button
            key={r.id}
            className={`flex-shrink-0 px-4 py-2 rounded-tag text-sm font-medium transition-all ${
              isActive
                ? 'bg-primary text-text-main shadow-sm'
                : 'bg-white text-text-secondary border border-border'
            }`}
            onClick={() => onChange(r.id)}
          >
            {r.name}
          </button>
        );
      })}
    </div>
  );
}
