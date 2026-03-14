import { categoryColors } from '../data/restaurants';
import { UtensilsCrossed, Soup, Flame, Beef, Candy, Coffee, IceCreamCone, Pizza } from 'lucide-react';

const categoryIcons: Record<string, React.ElementType> = {
  '米饭快餐': UtensilsCrossed,
  '面食': Soup,
  '麻辣烫/冒菜': Flame,
  '火锅/烤肉': Beef,
  '烧烤/炸串': Candy,
  '饮品/咖啡': Coffee,
  '甜品': IceCreamCone,
  '西餐/汉堡披萨': Pizza,
};

interface CategoryPlaceholderProps {
  category: string;
  size?: 'sm' | 'md';
}

export default function CategoryPlaceholder({ category, size = 'md' }: CategoryPlaceholderProps) {
  const bgColor = categoryColors[category] || '#F5F5F5';
  const Icon = categoryIcons[category] || UtensilsCrossed;
  const sizeClass = size === 'sm' ? 'w-16 h-16' : 'w-24 h-24';
  const iconSize = size === 'sm' ? 20 : 28;

  return (
    <div
      className={`${sizeClass} rounded-card flex flex-col items-center justify-center gap-1 flex-shrink-0`}
      style={{ backgroundColor: bgColor }}
    >
      <Icon size={iconSize} className="text-text-secondary/60" />
      <span className="text-[10px] text-text-secondary/80 font-medium leading-none">{category}</span>
    </div>
  );
}
