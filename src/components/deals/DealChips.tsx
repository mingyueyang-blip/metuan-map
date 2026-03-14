const defaultTags = ['外卖', '到店', '饮品', '夜宵', '新客专享', '学生专享'];
const didiTags = ['去吃前', '吃完回校', '夜宵返程', '多人同行', '新客'];

interface DealChipsProps {
  selectedTag: string | null;
  onTagChange: (tag: string | null) => void;
  platform?: string;
}

export default function DealChips({ selectedTag, onTagChange, platform }: DealChipsProps) {
  const tags = platform === '滴滴' ? didiTags : defaultTags;

  return (
    <div className="flex gap-2 overflow-x-auto hide-scrollbar px-4 pb-2">
      {tags.map((tag) => {
        const isActive = selectedTag === tag;
        return (
          <button
            key={tag}
            className={`flex-shrink-0 px-3 py-1 rounded-tag text-xs font-medium transition-all ${
              isActive
                ? 'bg-primary text-text-main'
                : 'bg-gray-50 text-text-secondary border border-border'
            }`}
            onClick={() => onTagChange(isActive ? null : tag)}
          >
            {tag}
          </button>
        );
      })}
    </div>
  );
}
