type Platform = '推荐' | '美团' | '滴滴' | '校园福利';

const platforms: Platform[] = ['推荐', '美团', '滴滴', '校园福利'];

interface PlatformTabsProps {
  current: Platform;
  onChange: (p: Platform) => void;
}

export default function PlatformTabs({ current, onChange }: PlatformTabsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto hide-scrollbar px-4 py-3">
      {platforms.map((p) => {
        const isActive = current === p;
        return (
          <button
            key={p}
            className={`flex-shrink-0 px-4 py-2 rounded-tag text-sm font-medium transition-all ${
              isActive
                ? 'bg-primary text-text-main shadow-sm'
                : 'bg-white text-text-secondary border border-border'
            }`}
            onClick={() => onChange(p)}
          >
            {p}
          </button>
        );
      })}
    </div>
  );
}
