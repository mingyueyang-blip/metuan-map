import { useState, useRef, useEffect } from 'react';
import { Search, X, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { schools } from '../../data/schools';

interface MapTopBarProps {
  selectedSchool: string;
  onSchoolChange: (id: string) => void;
  searchKeyword: string;
  onSearchChange: (kw: string) => void;
  onOpenFilter: () => void;
}

export default function MapTopBar({
  selectedSchool,
  onSchoolChange,
  searchKeyword,
  onSearchChange,
  onOpenFilter,
}: MapTopBarProps) {
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isSchoolDropdownOpen, setIsSchoolDropdownOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const currentSchool = schools.find((s) => s.id === selectedSchool)!;

  useEffect(() => {
    if (isSearchExpanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isSearchExpanded]);

  const handleCancelSearch = () => {
    setIsSearchExpanded(false);
    onSearchChange('');
  };

  return (
    <div className="sticky top-0 z-30 bg-white border-b border-border">
      <div className="flex items-center gap-2 px-4 h-12">
        {/* School selector */}
        {!isSearchExpanded && (
          <div className="relative">
            <button
              className="flex items-center gap-1 text-sm font-bold text-text-main"
              onClick={() => setIsSchoolDropdownOpen(!isSchoolDropdownOpen)}
            >
              {currentSchool.name}
              <ChevronDown size={14} />
            </button>
            {isSchoolDropdownOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setIsSchoolDropdownOpen(false)} />
                <div className="absolute top-full left-0 mt-1 bg-white rounded-card shadow-lg border border-border z-20 py-1 min-w-[120px]">
                  {schools.map((s) => (
                    <button
                      key={s.id}
                      className={`w-full text-left px-3 py-2 text-sm transition-colors ${
                        s.id === selectedSchool
                          ? 'text-primary-hover font-bold bg-primary-soft/30'
                          : 'text-text-main hover:bg-gray-50'
                      }`}
                      onClick={() => {
                        onSchoolChange(s.id);
                        setIsSchoolDropdownOpen(false);
                      }}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Search area */}
        <div className="flex-1 flex items-center">
          {isSearchExpanded ? (
            <div className="flex items-center gap-2 flex-1">
              <div className="flex-1 flex items-center gap-2 bg-gray-50 rounded-tag px-3 py-1.5">
                <Search size={14} className="text-text-secondary flex-shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={searchKeyword}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="搜索店名、品类..."
                  className="flex-1 bg-transparent text-sm text-text-main outline-none placeholder:text-text-secondary/60"
                />
                {searchKeyword && (
                  <button onClick={() => onSearchChange('')} className="text-text-secondary">
                    <X size={14} />
                  </button>
                )}
              </div>
              <button
                onClick={handleCancelSearch}
                className="text-sm text-text-secondary whitespace-nowrap"
              >
                取消
              </button>
            </div>
          ) : (
            <button
              className="flex-1 flex items-center gap-2 bg-gray-50 rounded-tag px-3 py-1.5 ml-2"
              onClick={() => setIsSearchExpanded(true)}
            >
              <Search size={14} className="text-text-secondary" />
              <span className="text-sm text-text-secondary/60">搜索店名、品类...</span>
            </button>
          )}
        </div>

        {/* Filter button */}
        {!isSearchExpanded && (
          <button
            onClick={onOpenFilter}
            className="w-8 h-8 flex items-center justify-center text-text-secondary hover:text-text-main transition-colors"
          >
            <SlidersHorizontal size={18} />
          </button>
        )}
      </div>
    </div>
  );
}
