import { useState, useCallback } from 'react';
import { X } from 'lucide-react';
import type { Restaurant, SelectedFilters } from '../../types';
import { useFilteredRestaurants } from '../../hooks/useFilteredRestaurants';
import MapTopBar from './MapTopBar';
import MapHero from './MapHero';
import SceneChips from './SceneChips';
import ResultSheet from './ResultSheet';
import FilterBottomSheet from './FilterBottomSheet';
import SpinEntryCard from '../spin/SpinEntryCard';

const defaultFilters: SelectedFilters = {
  distance: null,
  budget: null,
  category: null,
  tags: [],
};

interface MapPageProps {
  selectedSchool: string;
  onSchoolChange: (id: string) => void;
  selectedScene: string | null;
  onSceneChange: (id: string | null) => void;
  gachaCuisineId: string | null;
  onClearGacha: () => void;
  onOpenDetail: (restaurant: Restaurant) => void;
  temporarySubcategoryFilter?: string | null;
  onClearSpinFilter?: () => void;
  onOpenSpin?: () => void;
}

export default function MapPage({
  selectedSchool,
  onSchoolChange,
  selectedScene,
  onSceneChange,
  gachaCuisineId,
  onClearGacha,
  onOpenDetail,
  temporarySubcategoryFilter,
  onClearSpinFilter,
  onOpenSpin,
}: MapPageProps) {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedFilters, setSelectedFilters] = useState<SelectedFilters>(defaultFilters);
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const { filteredRestaurants, resultCount } = useFilteredRestaurants({
    schoolId: selectedSchool,
    sceneId: selectedScene,
    filters: selectedFilters,
    gachaCuisineId,
    searchKeyword,
    temporarySubcategoryFilter,
  });

  const handleSceneToggle = useCallback(
    (id: string) => {
      onSceneChange(id === selectedScene ? null : id);
    },
    [selectedScene, onSceneChange]
  );

  const handleMarkerClick = useCallback(
    (restaurant: Restaurant) => {
      setHighlightedId(restaurant.id);
      onOpenDetail(restaurant);
    },
    [onOpenDetail]
  );

  const handleCardClick = useCallback(
    (restaurant: Restaurant) => {
      setHighlightedId(restaurant.id);
      onOpenDetail(restaurant);
    },
    [onOpenDetail]
  );

  const handleResetFilters = useCallback(() => {
    setSelectedFilters(defaultFilters);
    onClearGacha();
    onClearSpinFilter?.();
    setSearchKeyword('');
  }, [onClearGacha, onClearSpinFilter]);

  return (
    <div className="flex flex-col min-h-screen">
      <MapTopBar
        selectedSchool={selectedSchool}
        onSchoolChange={onSchoolChange}
        searchKeyword={searchKeyword}
        onSearchChange={setSearchKeyword}
        onOpenFilter={() => setIsFilterSheetOpen(true)}
      />

      {/* Spin entry card (when no spin filter active) */}
      {!temporarySubcategoryFilter && onOpenSpin && (
        <SpinEntryCard onClick={onOpenSpin} />
      )}

      {/* Spin filter active banner */}
      {temporarySubcategoryFilter && (
        <div className="mx-4 mt-2 mb-1 flex items-center justify-between px-4 py-2.5 bg-primary-soft/60 rounded-card border border-primary/20">
          <span className="text-sm font-medium text-text-main">
            🎯 正在看「{temporarySubcategoryFilter}」的推荐
          </span>
          <button
            className="flex items-center gap-1 text-xs text-text-secondary hover:text-primary-hover transition-colors"
            onClick={onClearSpinFilter}
          >
            <X size={14} />
            清除推荐
          </button>
        </div>
      )}

      {/* Map area with scene chips overlay */}
      <div className="relative">
        <SceneChips selectedScene={selectedScene} onSceneToggle={handleSceneToggle} />
        <MapHero
          selectedSchool={selectedSchool}
          restaurants={filteredRestaurants}
          highlightedId={highlightedId}
          selectedScene={selectedScene}
          onMarkerClick={handleMarkerClick}
        />
      </div>

      {/* Result sheet */}
      <ResultSheet
        restaurants={filteredRestaurants}
        resultCount={resultCount}
        selectedScene={selectedScene}
        gachaCuisineId={gachaCuisineId}
        onClearGacha={onClearGacha}
        selectedFilters={selectedFilters}
        onFilterChange={setSelectedFilters}
        highlightedId={highlightedId}
        onCardClick={handleCardClick}
        onReset={handleResetFilters}
      />

      <FilterBottomSheet
        isOpen={isFilterSheetOpen}
        onClose={() => setIsFilterSheetOpen(false)}
        selectedFilters={selectedFilters}
        onFilterChange={setSelectedFilters}
      />
    </div>
  );
}
