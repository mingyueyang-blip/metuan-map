import type { SpinConditions, TastePreference, DistancePreference } from '../../types';

interface SpinConditionFormProps {
  conditions: SpinConditions;
  onChange: (conditions: SpinConditions) => void;
}

const subSceneOptions = [
  { value: 'solo', label: '正餐' },
  { value: 'afternoon-tea', label: '下午茶' },
  { value: 'late-night', label: '夜宵' },
];

const budgetOptions = [
  { value: 'low', label: '20以内' },
  { value: 'mid', label: '20-40' },
  { value: 'high', label: '40+' },
];

const tasteOptions: { value: TastePreference; label: string }[] = [
  { value: 'heavy', label: '重口味' },
  { value: 'light', label: '清淡' },
  { value: 'any', label: '都行' },
];

const distanceOptions: { value: DistancePreference; label: string }[] = [
  { value: '5', label: '5分钟内' },
  { value: '10', label: '10分钟内' },
  { value: 'any', label: '都行' },
];

function ChipGroup<T extends string>({
  label,
  options,
  selected,
  onSelect,
}: {
  label: string;
  options: { value: T; label: string }[];
  selected: T | null;
  onSelect: (v: T | null) => void;
}) {
  return (
    <div className="mb-4">
      <h4 className="text-sm font-bold text-text-main mb-2">{label}</h4>
      <div className="flex gap-2 flex-wrap">
        {options.map((opt) => {
          const isActive = selected === opt.value;
          return (
            <button
              key={opt.value}
              className={`px-3 py-1.5 rounded-tag text-xs font-medium transition-all ${
                isActive
                  ? 'bg-primary text-text-main'
                  : 'bg-gray-50 text-text-secondary border border-border'
              }`}
              onClick={() => onSelect(isActive ? null : opt.value)}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function SpinConditionForm({ conditions, onChange }: SpinConditionFormProps) {
  return (
    <div className="px-1">
      <ChipGroup
        label="你想吃什么？"
        options={subSceneOptions}
        selected={conditions.scene || 'solo'}
        onSelect={(v) => onChange({ ...conditions, scene: v || 'solo' })}
      />
      <ChipGroup
        label="预算"
        options={budgetOptions}
        selected={conditions.budget}
        onSelect={(v) => onChange({ ...conditions, budget: v })}
      />
      <ChipGroup
        label="口味"
        options={tasteOptions}
        selected={conditions.taste}
        onSelect={(v) => onChange({ ...conditions, taste: v || 'any' })}
      />
      <ChipGroup
        label="距离"
        options={distanceOptions}
        selected={conditions.distance}
        onSelect={(v) => onChange({ ...conditions, distance: v || 'any' })}
      />
    </div>
  );
}
