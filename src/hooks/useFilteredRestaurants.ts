import { useMemo } from 'react';
import type { Restaurant, SelectedFilters } from '../types';
import { restaurants } from '../data/restaurants';
import { scenes } from '../data/scenes';
import { gachaCuisines } from '../data/gacha';

interface UseFilteredRestaurantsParams {
  schoolId: string;
  sceneId: string | null;
  filters: SelectedFilters;
  gachaCuisineId: string | null;
  searchKeyword?: string;
  temporarySubcategoryFilter?: string | null;
}

interface UseFilteredRestaurantsResult {
  filteredRestaurants: Restaurant[];
  resultCount: number;
  allSchoolRestaurants: Restaurant[];
}

export function useFilteredRestaurants({
  schoolId,
  sceneId,
  filters,
  gachaCuisineId,
  searchKeyword = '',
  temporarySubcategoryFilter,
}: UseFilteredRestaurantsParams): UseFilteredRestaurantsResult {
  return useMemo(() => {
    const schoolRestaurants = restaurants.filter((r) => r.schoolId === schoolId);
    let filtered = [...schoolRestaurants];

    // Search keyword filter
    if (searchKeyword.trim()) {
      const kw = searchKeyword.trim().toLowerCase();
      filtered = filtered.filter(
        (r) =>
          r.name.toLowerCase().includes(kw) ||
          r.category.toLowerCase().includes(kw) ||
          r.subcategory.toLowerCase().includes(kw) ||
          r.cuisine.toLowerCase().includes(kw)
      );
    }

    // Hard filters
    if (filters.distance) {
      const maxWalk = parseInt(filters.distance);
      filtered = filtered.filter((r) => r.walkTime <= maxWalk);
    }

    if (filters.budget) {
      filtered = filtered.filter((r) => {
        if (filters.budget === 'low') return r.avgPrice < 20;
        if (filters.budget === 'mid') return r.avgPrice >= 20 && r.avgPrice <= 40;
        if (filters.budget === 'high') return r.avgPrice > 40;
        return true;
      });
    }

    if (filters.category) {
      filtered = filtered.filter((r) => r.category === filters.category);
    }

    if (filters.tags.length > 0) {
      filtered = filtered.filter((r) =>
        filters.tags.some((tag) => r.tags.includes(tag))
      );
    }

    // Gacha cuisine filter
    if (gachaCuisineId) {
      const gachaCuisine = gachaCuisines.find((g) => g.id === gachaCuisineId);
      if (gachaCuisine) {
        filtered = filtered.filter((r) => gachaCuisine.relatedCategories.includes(r.category));
      }
    }

    // Spin subcategory filter (temporary, from 扭一下 result)
    if (temporarySubcategoryFilter) {
      filtered = filtered.filter((r) => r.subcategory === temporarySubcategoryFilter);
    }

    // Scene soft sort
    if (sceneId) {
      const scene = scenes.find((s) => s.id === sceneId);
      if (scene) {
        filtered.sort((a, b) => {
          const scoreA =
            (a.scenes.includes(sceneId) ? 10 : 0) +
            (scene.relatedCategories.includes(a.category) ? 5 : 0) +
            a.tags.filter((t) => scene.defaultTags.includes(t)).length;
          const scoreB =
            (b.scenes.includes(sceneId) ? 10 : 0) +
            (scene.relatedCategories.includes(b.category) ? 5 : 0) +
            b.tags.filter((t) => scene.defaultTags.includes(t)).length;
          return scoreB - scoreA;
        });
      }
    }

    return {
      filteredRestaurants: filtered,
      resultCount: filtered.length,
      allSchoolRestaurants: schoolRestaurants,
    };
  }, [schoolId, sceneId, filters, gachaCuisineId, searchKeyword, temporarySubcategoryFilter]);
}
