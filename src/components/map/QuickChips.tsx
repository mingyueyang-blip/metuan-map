import type { SelectedFilters } from '../../types';

interface QuickChipsProps {
  selectedFilters: SelectedFilters;
  onFilterChange: (filters: SelectedFilters) => void;
}

const quickOptions = [
  { key: 'distance', value: '10', label: '10分钟内' },
  { key: 'budget', value: 'low', label: '20元以下' },
  { key: 'budget', value: 'mid', label: '20-40元' },
  { key: 'tags', value: '出餐快', label: '出餐快' },
  { key: 'tags', value: '夜宵友好', label: '夜宵友好' },
];

export default function QuickChips({ selectedFilters, onFilterChange }: QuickChipsProps) {
  const isActive = (key: string, value: string): boolean => {
    if (key === 'distance') return selectedFilters.distance === value;
    if (key === 'budget') return selectedFilters.budget === value;
    if (key === 'tags') return selectedFilters.tags.includes(value);
    return false;
  };

  const handleToggle = (key: string, value: string) => {
    const newFilters = { ...selectedFilters };
    if (key === 'distance') {
      newFilters.distance = newFilters.distance === value ? null : value;
    } else if (key === 'budget') {
      newFilters.budget = newFilters.budget === value ? null : value;
    } else if (key === 'tags') {
      newFilters.tags = newFilters.tags.includes(value)
        ? newFilters.tags.filter((t) => t !== value)
        : [...newFilters.tags, value];
    }
    onFilterChange(newFilters);
  };

  return (
    <div className="flex gap-2 overflow-x-auto hide-scrollbar px-4 py-2">
      {quickOptions.map((opt) => {
        const active = isActive(opt.key, opt.value);
        return (
          <button
            key={`${opt.key}-${opt.value}`}
            className={`flex-shrink-0 px-3 py-1 rounded-tag text-xs font-medium transition-all ${
              active
                ? 'bg-primary text-text-main'
                : 'bg-gray-50 text-text-secondary border border-border'
            }`}
            onClick={() => handleToggle(opt.key, opt.value)}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
