import { useState } from 'react';
import type { Restaurant } from '../../types';
import { schools } from '../../data/schools';
import { useRanking, rankMeta } from '../../hooks/useRanking';
import type { RankType } from '../../hooks/useRanking';
import RankTabs from './RankTabs';
import RankHeroCard from './RankHeroCard';
import RankCard from './RankCard';
import { ChevronDown } from 'lucide-react';

interface RankingPageProps {
  selectedSchool: string;
  onSchoolChange: (id: string) => void;
  onOpenDetail: (restaurant: Restaurant) => void;
}

export default function RankingPage({ selectedSchool, onSchoolChange, onOpenDetail }: RankingPageProps) {
  const [rankType, setRankType] = useState<RankType>('overall');
  const [isSchoolOpen, setIsSchoolOpen] = useState(false);
  const ranked = useRanking(selectedSchool, rankType);
  const currentSchool = schools.find((s) => s.id === selectedSchool)!;
  const currentRank = rankMeta.find((r) => r.id === rankType)!;

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar (no search, constraint 5) */}
      <div className="sticky top-0 z-30 bg-white border-b border-border">
        <div className="flex items-center justify-between px-4 h-12">
          <div className="relative">
            <button
              className="flex items-center gap-1 text-sm font-bold text-text-main"
              onClick={() => setIsSchoolOpen(!isSchoolOpen)}
            >
              {currentSchool.name}
              <ChevronDown size={14} />
            </button>
            {isSchoolOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setIsSchoolOpen(false)} />
                <div className="absolute top-full left-0 mt-1 bg-white rounded-card shadow-lg border border-border z-20 py-1 min-w-[120px]">
                  {schools.map((s) => (
                    <button
                      key={s.id}
                      className={`w-full text-left px-3 py-2 text-sm transition-colors ${
                        s.id === selectedSchool ? 'text-primary-hover font-bold bg-primary-soft/30' : 'text-text-main hover:bg-gray-50'
                      }`}
                      onClick={() => { onSchoolChange(s.id); setIsSchoolOpen(false); }}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
          <span className="text-base font-bold text-text-main">榜单</span>
          <div className="w-8" />
        </div>
      </div>

      {/* Rank tabs */}
      <RankTabs current={rankType} onChange={setRankType} />

      {/* Hero card */}
      {ranked.length > 0 && (
        <RankHeroCard
          restaurant={ranked[0].restaurant}
          reason={ranked[0].reason}
          rankName={currentRank.name}
          onClick={() => onOpenDetail(ranked[0].restaurant)}
        />
      )}

      {/* Rank list */}
      <div className="px-4 pb-20">
        {ranked.map((item, index) => (
          <RankCard
            key={item.restaurant.id}
            rank={index + 1}
            restaurant={item.restaurant}
            reason={item.reason}
            onClick={() => onOpenDetail(item.restaurant)}
          />
        ))}
      </div>
    </div>
  );
}
