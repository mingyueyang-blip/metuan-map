import type { SelectedFilters } from '../../types';
import { filterCategories } from '../../data/filters';
import BottomSheet from '../BottomSheet';
import Tag from '../ui/Tag';
import Button from '../ui/Button';

interface FilterBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  selectedFilters: SelectedFilters;
  onFilterChange: (filters: SelectedFilters) => void;
}

export default function FilterBottomSheet({
  isOpen,
  onClose,
  selectedFilters,
  onFilterChange,
}: FilterBottomSheetProps) {
  const handleToggle = (key: string, value: string) => {
    const newFilters = { ...selectedFilters };
    if (key === 'tags') {
      newFilters.tags = newFilters.tags.includes(value)
        ? newFilters.tags.filter((t) => t !== value)
        : [...newFilters.tags, value];
    } else {
      const k = key as 'distance' | 'budget' | 'category';
      newFilters[k] = newFilters[k] === value ? null : value;
    }
    onFilterChange(newFilters);
  };

  const handleReset = () => {
    onFilterChange({ distance: null, budget: null, category: null, tags: [] });
  };

  const isSelected = (key: string, value: string): boolean => {
    if (key === 'tags') return selectedFilters.tags.includes(value);
    return selectedFilters[key as 'distance' | 'budget' | 'category'] === value;
  };

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title="筛选" maxHeight="70vh">
      {filterCategories.map((cat) => (
        <div key={cat.key} className="mb-4">
          <h4 className="text-sm font-bold text-text-main mb-2">{cat.label}</h4>
          <div className="flex gap-2 flex-wrap">
            {cat.options.map((opt) => (
              <Tag
                key={opt.value}
                label={opt.label}
                variant={isSelected(cat.key, opt.value) ? 'selected' : 'default'}
                onClick={() => handleToggle(cat.key, opt.value)}
              />
            ))}
          </div>
        </div>
      ))}

      <div className="flex gap-3 mt-4 pt-4 border-t border-border">
        <Button variant="secondary" size="md" fullWidth onClick={handleReset}>
          重置
        </Button>
        <Button variant="primary" size="md" fullWidth onClick={onClose}>
          确定
        </Button>
      </div>
    </BottomSheet>
  );
}
