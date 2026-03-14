import type { FilterCategory } from '../types';

export const filterCategories: FilterCategory[] = [
  {
    key: 'distance',
    label: '距离',
    options: [
      { value: '5', label: '5分钟内' },
      { value: '10', label: '10分钟内' },
      { value: '15', label: '15分钟内' },
    ],
  },
  {
    key: 'budget',
    label: '价格',
    options: [
      { value: 'low', label: '20元以下' },
      { value: 'mid', label: '20-40元' },
      { value: 'high', label: '40元以上' },
    ],
  },
  {
    key: 'category',
    label: '品类',
    options: [
      { value: '米饭快餐', label: '米饭快餐' },
      { value: '面食', label: '面食' },
      { value: '麻辣烫/冒菜', label: '麻辣烫/冒菜' },
      { value: '火锅/烤肉', label: '火锅/烤肉' },
      { value: '烧烤/炸串', label: '烧烤/炸串' },
      { value: '饮品/咖啡', label: '饮品/咖啡' },
      { value: '甜品', label: '甜品' },
      { value: '西餐/汉堡披萨', label: '西餐/汉堡披萨' },
    ],
  },
  {
    key: 'tags',
    label: '标签',
    options: [
      { value: '出餐快', label: '出餐快' },
      { value: '性价比高', label: '性价比高' },
      { value: '适合一个人', label: '适合一个人' },
      { value: '适合聊天', label: '适合聊天' },
      { value: '夜宵友好', label: '夜宵友好' },
    ],
  },
];
