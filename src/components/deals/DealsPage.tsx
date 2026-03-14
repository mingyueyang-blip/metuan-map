import { useState, useMemo } from 'react';
import { schools } from '../../data/schools';
import { deals } from '../../data/deals';
import PlatformTabs from './PlatformTabs';
import DealChips from './DealChips';
import DealBanner from './DealBanner';
import DealCard from './DealCard';
import { ChevronDown } from 'lucide-react';

type Platform = '推荐' | '美团' | '滴滴' | '校园福利';

interface DealsPageProps {
  selectedSchool: string;
  onSchoolChange: (id: string) => void;
}

export default function DealsPage({ selectedSchool, onSchoolChange }: DealsPageProps) {
  const [platform, setPlatform] = useState<Platform>('推荐');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [isSchoolOpen, setIsSchoolOpen] = useState(false);
  const currentSchool = schools.find((s) => s.id === selectedSchool)!;

  const filteredDeals = useMemo(() => {
    let result = deals;
    if (platform !== '推荐') {
      result = result.filter((d) => d.platform === platform);
    }
    if (selectedTag) {
      result = result.filter((d) => d.tags.includes(selectedTag));
    }
    return result;
  }, [platform, selectedTag]);

  // Find a banner deal (first recommended one)
  const bannerDeal = deals.find((d) => d.platform === '推荐' && d.id === 'D13');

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
          <span className="text-base font-bold text-text-main">优惠</span>
          <div className="w-8" />
        </div>
      </div>

      {/* Platform tabs */}
      <PlatformTabs current={platform} onChange={(p) => { setPlatform(p); setSelectedTag(null); }} />

      {/* Chips */}
      <DealChips selectedTag={selectedTag} onTagChange={setSelectedTag} platform={platform} />

      {/* Banner */}
      {platform === '推荐' && bannerDeal && <DealBanner deal={bannerDeal} />}

      {/* Deal list */}
      <div className="px-4 pb-20">
        {filteredDeals.map((deal) => (
          <DealCard key={deal.id} deal={deal} />
        ))}
        {filteredDeals.length === 0 && (
          <div className="flex flex-col items-center py-12 text-text-secondary text-sm">
            <p>暂无相关优惠</p>
          </div>
        )}
      </div>
    </div>
  );
}
