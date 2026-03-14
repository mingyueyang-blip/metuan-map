import { useMemo } from 'react';
import type { Restaurant } from '../types';
import { restaurants } from '../data/restaurants';
import { heatSignals } from '../data/reviews';

export type RankType = 'overall' | 'heat' | 'value' | 'date' | 'late-night' | 'small-group';

interface RankItem {
  restaurant: Restaurant;
  reason: string;
}

const rankMeta: { id: RankType; name: string }[] = [
  { id: 'overall', name: '综合推荐' },
  { id: 'heat', name: '同校热度' },
  { id: 'value', name: '性价比' },
  { id: 'date', name: '约会榜' },
  { id: 'late-night', name: '夜宵榜' },
  { id: 'small-group', name: '小聚餐' },
];

export { rankMeta };

export function useRanking(schoolId: string, rankType: RankType): RankItem[] {
  return useMemo(() => {
    const schoolRestaurants = restaurants.filter((r) => r.schoolId === schoolId);
    const heatMap = new Map(heatSignals.map((h) => [h.restaurantId, h.label]));

    const scored = schoolRestaurants.map((r) => {
      const hasHeat = heatMap.has(r.id);
      let score = 0;
      let reason = '';

      switch (rankType) {
        case 'overall':
          score = r.rating * 10 + (hasHeat ? 5 : 0) + (r.featuredLevel === 'bubble' ? 3 : 0);
          reason = `评分${r.rating} · ${hasHeat ? heatMap.get(r.id) : '口碑稳定'}`;
          break;
        case 'heat':
          score = (hasHeat ? 20 : 0) + r.rating * 5 + (r.featuredLevel === 'bubble' ? 5 : 0);
          reason = hasHeat ? `${heatMap.get(r.id)}` : '稳定推荐';
          break;
        case 'value':
          score = (50 - r.avgPrice) + r.rating * 5;
          reason = `¥${r.avgPrice}/人 · 评分${r.rating}`;
          break;
        case 'date':
          score = (r.scenes.includes('date') ? 20 : 0) + (r.tags.includes('适合聊天') ? 10 : 0) + r.rating * 3;
          reason = r.scenes.includes('date') ? '约会场景适配' : '环境不错';
          break;
        case 'late-night':
          score = (r.scenes.includes('late-night') ? 20 : 0) + (r.tags.includes('夜宵友好') ? 10 : 0) + r.rating * 3;
          reason = r.scenes.includes('late-night') ? '夜宵友好' : '营业较晚';
          break;
        case 'small-group':
          score = (r.scenes.includes('small-group') ? 20 : 0) + (r.tags.includes('适合聊天') ? 10 : 0) + r.rating * 3;
          reason = r.scenes.includes('small-group') ? '2-4人首选' : '也适合小聚';
          break;
      }

      return { restaurant: r, score, reason };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.map(({ restaurant, reason }) => ({ restaurant, reason }));
  }, [schoolId, rankType]);
}
