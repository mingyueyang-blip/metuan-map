import { SearchX } from 'lucide-react';
import Button from './ui/Button';

interface EmptyStateProps {
  onReset: () => void;
}

export default function EmptyState({ onReset }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-8">
      <SearchX size={48} className="text-gray-300 mb-4" />
      <p className="text-sm font-medium text-text-main mb-1">附近暂时没有完全匹配的店</p>
      <p className="text-xs text-text-secondary mb-6">试试放宽距离或价格条件</p>
      <Button variant="secondary" size="md" onClick={onReset}>
        重置筛选
      </Button>
    </div>
  );
}
