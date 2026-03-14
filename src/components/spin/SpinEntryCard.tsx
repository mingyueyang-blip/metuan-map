import { Sparkles } from 'lucide-react';

interface SpinEntryCardProps {
  onClick: () => void;
}

export default function SpinEntryCard({ onClick }: SpinEntryCardProps) {
  return (
    <button
      className="mx-4 mt-2 mb-1 flex items-center gap-3 px-4 py-3 bg-primary-soft/60 rounded-card border border-primary/20 hover:bg-primary-soft transition-colors text-left w-[calc(100%-2rem)]"
      onClick={onClick}
    >
      <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
        <Sparkles size={18} className="text-text-main" />
      </div>
      <div className="flex-1 min-w-0">
        <span className="text-sm font-bold text-text-main">不知道吃什么？扭一下</span>
        <p className="text-[11px] text-text-secondary mt-0.5">选条件 → 出结果 → 直达地图</p>
      </div>
    </button>
  );
}
