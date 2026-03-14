import { useCallback, useRef } from 'react';
import type { SpinConditions, SpinResult } from '../types';
import { spinCuisines } from '../data/spinCuisines';
import { restaurants } from '../data/restaurants';

interface UseSpinParams {
  schoolId: string;
}

export function useSpin({ schoolId }: UseSpinParams) {
  const lastResult = useRef<string | null>(null);

  const spin = useCallback(
    (conditions: SpinConditions): SpinResult => {
      const schoolRestaurants = restaurants.filter((r) => r.schoolId === schoolId);
      const schoolSubcategories = new Set(schoolRestaurants.map((r) => r.subcategory));

      // Start with all subcategories available in this school
      let candidates = spinCuisines.filter((c) => schoolSubcategories.has(c.subcategory));

      // Taste filter (skip for afternoon-tea scene)
      if (conditions.taste !== 'any' && conditions.scene !== 'afternoon-tea') {
        candidates = candidates.filter(
          (c) => c.taste === conditions.taste || c.taste === 'neutral'
        );
      }

      // Budget filter — check if any restaurant with this subcategory fits budget
      if (conditions.budget) {
        const maxPrice = parseBudget(conditions.budget);
        if (maxPrice !== null) {
          candidates = candidates.filter((c) =>
            schoolRestaurants.some(
              (r) => r.subcategory === c.subcategory && r.avgPrice <= maxPrice
            )
          );
        }
      }

      // Distance filter with fallback: 5min → 10min → any
      if (conditions.distance !== 'any') {
        const maxWalk = parseInt(conditions.distance);
        let relaxed = false;

        const distFiltered = candidates.filter((c) =>
          schoolRestaurants.some(
            (r) => r.subcategory === c.subcategory && r.walkTime <= maxWalk
          )
        );

        if (distFiltered.length > 0) {
          candidates = distFiltered;
        } else if (maxWalk === 5) {
          // Fallback: try 10 min
          const relaxedFiltered = candidates.filter((c) =>
            schoolRestaurants.some(
              (r) => r.subcategory === c.subcategory && r.walkTime <= 10
            )
          );
          if (relaxedFiltered.length > 0) {
            candidates = relaxedFiltered;
            relaxed = true;
          } else {
            relaxed = true;
          }
        } else {
          relaxed = true;
        }

        if (relaxed && candidates.length > 0) {
          // Pick from candidates (already relaxed) and mark
          const pick = weightedRandom(candidates, lastResult.current);
          lastResult.current = pick.subcategory;
          return {
            subcategory: pick.subcategory,
            reason: pick.reasons[Math.floor(Math.random() * pick.reasons.length)],
            relaxed: true,
          };
        }
      }

      // Final pick
      if (candidates.length === 0) {
        // Ultimate fallback — just pick anything from school
        candidates = spinCuisines.filter((c) => schoolSubcategories.has(c.subcategory));
      }

      const pick = weightedRandom(candidates, lastResult.current);
      lastResult.current = pick.subcategory;

      return {
        subcategory: pick.subcategory,
        reason: pick.reasons[Math.floor(Math.random() * pick.reasons.length)],
      };
    },
    [schoolId]
  );

  return { spin };
}

function parseBudget(budget: string): number | null {
  if (budget === 'low') return 20;
  if (budget === 'mid') return 40;
  if (budget === 'high') return 999;
  const num = parseInt(budget);
  return isNaN(num) ? null : num;
}

function weightedRandom(
  candidates: typeof spinCuisines,
  lastPick: string | null
) {
  // Avoid repeating last result if possible
  const filtered =
    candidates.length > 1
      ? candidates.filter((c) => c.subcategory !== lastPick)
      : candidates;

  const idx = Math.floor(Math.random() * filtered.length);
  return filtered[idx];
}
