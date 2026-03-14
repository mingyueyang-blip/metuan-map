import { useMemo } from 'react';
import type { GroupDining, Restaurant, Deal } from '../types';
import { restaurants } from '../data/restaurants';
import { spinCuisines } from '../data/spinCuisines';
import { deals } from '../data/deals';

/** Map group type → preferred subcategories (high affinity) */
const typeToSubcategories: Record<string, string[]> = {
  '火锅局': ['火锅', '小火锅'],
  '烧烤局': ['烧烤', '炭火烤肉', '炸串'],
  '下午茶': ['咖啡', '奶茶', '果茶', '柠檬茶', '蛋糕甜品', '冰品/糖水', '港式糖水'],
  '小聚餐': ['小火锅', '烧烤', '披萨', '西餐简餐'],
  '夜宵局': ['烧烤', '炸串', '麻辣烫', '重庆小面', '汉堡'],
  '约饭局': ['西餐简餐', '焗饭简餐', '咖啡', '蛋糕甜品', '披萨'],
  '社团聚餐': ['火锅', '烧烤', '炭火烤肉'],
};

const lateNightBoost = ['烧烤', '炸串', '麻辣烫', '重庆小面', '汉堡', '冒菜'];
const afternoonBoost = ['咖啡', '奶茶', '果茶', '柠檬茶', '蛋糕甜品', '冰品/糖水', '港式糖水'];

// ============ Voting Candidate Generation ============

export function generateVotingCandidates(group: GroupDining): string[] {
  const schoolRestaurants = restaurants.filter((r) => r.schoolId === group.schoolId);
  const availableSubs = new Set(schoolRestaurants.map((r) => r.subcategory));

  const candidates = spinCuisines
    .filter((c) => availableSubs.has(c.subcategory))
    .map((c) => {
      let score = 0;

      // 1. Type match (strongest signal)
      const typeSubs = typeToSubcategories[group.type] || [];
      if (typeSubs.includes(c.subcategory)) score += 30;

      // 2. Budget fit
      const maxPrice = parseBudgetStr(group.budget);
      if (maxPrice !== null) {
        const shopInBudget = schoolRestaurants.find(
          (r) => r.subcategory === c.subcategory && r.avgPrice <= maxPrice
        );
        if (shopInBudget) score += 15;
        else score -= 10;
      }

      // 3. Time weighting
      const hour = parseTimeHour(group.time);
      if (hour >= 22 || hour < 5) {
        if (lateNightBoost.includes(c.subcategory)) score += 10;
      } else if (hour >= 14 && hour < 17) {
        if (afternoonBoost.includes(c.subcategory)) score += 10;
      }

      // 4. Large groups favor shared-table types
      if (group.headcount >= 5) {
        if (['火锅', '烧烤', '炭火烤肉'].includes(c.subcategory)) score += 8;
      }

      // 5. Restaurant quality
      const bestRating = Math.max(
        ...schoolRestaurants
          .filter((r) => r.subcategory === c.subcategory)
          .map((r) => r.rating),
        0
      );
      score += bestRating * 2;

      return { subcategory: c.subcategory, taste: c.taste, score };
    });

  candidates.sort((a, b) => b.score - a.score);

  // Diversity: max 3 heavy-taste
  const result: string[] = [];
  let heavyCount = 0;

  for (const c of candidates) {
    if (result.length >= 6) break;
    if (c.taste === 'heavy' && heavyCount >= 3) continue;
    result.push(c.subcategory);
    if (c.taste === 'heavy') heavyCount++;
  }

  // Pad to at least 4
  if (result.length < 4) {
    for (const c of candidates) {
      if (result.length >= 4) break;
      if (!result.includes(c.subcategory)) result.push(c.subcategory);
    }
  }

  return result;
}

// ============ Shop Recommendation ============

export interface RecommendedShop {
  restaurant: Restaurant;
  reason: string;
  availableDeals: Deal[];
}

export function useGroupRecommend(group: GroupDining | null): RecommendedShop[] {
  return useMemo(() => {
    if (!group) return [];

    let targetSubs: string[];
    if (group.votingResult) {
      targetSubs = [group.votingResult];
    } else if (group.enableVoting && Object.keys(group.votes).length > 0) {
      const tally: Record<string, number> = {};
      Object.values(group.votes).forEach((picks) => {
        picks.forEach((sub) => { tally[sub] = (tally[sub] || 0) + 1; });
      });
      const sorted = Object.entries(tally).sort((a, b) => b[1] - a[1]);
      targetSubs = sorted.slice(0, 2).map(([sub]) => sub);
    } else {
      targetSubs = typeToSubcategories[group.type] || [];
    }

    if (targetSubs.length === 0) return [];

    const maxPrice = parseBudgetStr(group.budget);
    let candidates = restaurants.filter(
      (r) => r.schoolId === group.schoolId && targetSubs.includes(r.subcategory)
    );

    if (maxPrice !== null) {
      const bf = candidates.filter((r) => r.avgPrice <= maxPrice);
      if (bf.length > 0) candidates = bf;
    }

    candidates.sort((a, b) => {
      const scoreA = a.rating * 10 - a.walkTime + (a.benefits ? 3 : 0);
      const scoreB = b.rating * 10 - b.walkTime + (b.benefits ? 3 : 0);
      return scoreB - scoreA;
    });

    return candidates.slice(0, 3).map((r) => {
      const shopDeals = deals.filter(
        (d) => d.restaurantId === r.id || d.groupCompatible
      );
      const reasons: string[] = [];
      if (r.rating >= 4.5) reasons.push('高评分');
      if (r.walkTime <= 5) reasons.push('走路近');
      if (maxPrice && r.avgPrice <= maxPrice * 0.7) reasons.push('很划算');
      if (r.benefits) reasons.push('有优惠');
      const reason = reasons.length > 0
        ? reasons.join('、') + '，推荐试试'
        : r.recommendation;

      return { restaurant: r, reason, availableDeals: shopDeals };
    });
  }, [group]);
}

function parseBudgetStr(budget: string): number | null {
  const match = budget.match(/(\d+)/);
  return match ? parseInt(match[1]) : null;
}

function parseTimeHour(time: string): number {
  const [h] = time.split(':');
  return parseInt(h) || 19;
}
