import type { Scene } from '../types';

export const scenes: Scene[] = [
  {
    id: 'solo',
    name: '自己吃',
    icon: 'User',
    description: '下课就近解决',
    relatedCategories: ['米饭快餐', '面食', '麻辣烫/冒菜'],
    defaultTags: ['出餐快', '性价比高', '适合一个人'],
  },
  {
    id: 'small-group',
    name: '小聚餐',
    icon: 'Users',
    description: '2-4人刚刚好',
    relatedCategories: ['火锅/烤肉', '烧烤/炸串', '西餐/汉堡披萨'],
    defaultTags: ['适合聊天'],
  },
  {
    id: 'big-group',
    name: '大聚餐',
    icon: 'UsersRound',
    description: '适合多人开吃',
    relatedCategories: ['火锅/烤肉', '烧烤/炸串'],
    defaultTags: ['适合聊天'],
  },
  {
    id: 'date',
    name: '约会',
    icon: 'Heart',
    description: '环境和氛围优先',
    relatedCategories: ['西餐/汉堡披萨', '饮品/咖啡', '甜品'],
    defaultTags: ['适合聊天'],
  },
  {
    id: 'afternoon-tea',
    name: '下午茶',
    icon: 'Coffee',
    description: '适合坐坐聊聊',
    relatedCategories: ['饮品/咖啡', '甜品', '西餐/汉堡披萨'],
    defaultTags: ['适合聊天'],
  },
  {
    id: 'late-night',
    name: '夜宵',
    icon: 'Moon',
    description: '晚点也有得吃',
    relatedCategories: ['烧烤/炸串', '麻辣烫/冒菜', '面食'],
    defaultTags: ['夜宵友好'],
  },
];
