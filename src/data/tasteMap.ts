/**
 * 口味 → subcategory 映射
 * heavy: 重口味（辣/烤/火锅类）
 * light: 清淡口味
 * neutral: 中性，不参与口味过滤
 * 下午茶场景: 忽略口味条件
 */

export const heavySubcategories = [
  '麻辣烫', '麻辣香锅', '冒菜', '火锅', '小火锅',
  '炭火烤肉', '烧烤', '炸串', '重庆小面', '黄焖鸡米饭',
] as const;

export const lightSubcategories = [
  '咖啡', '西餐简餐', '焗饭简餐',
] as const;

export const neutralSubcategories = [
  '盖饭', '盖码饭', '石锅拌饭', '牛肉面',
  '汉堡', '披萨', '奶茶', '果茶', '柠檬茶',
  '蛋糕甜品', '冰品/糖水', '港式糖水',
] as const;

export type TasteCategory = 'heavy' | 'light' | 'neutral';

export function getSubcategoryTaste(subcategory: string): TasteCategory {
  if ((heavySubcategories as readonly string[]).includes(subcategory)) return 'heavy';
  if ((lightSubcategories as readonly string[]).includes(subcategory)) return 'light';
  return 'neutral';
}
