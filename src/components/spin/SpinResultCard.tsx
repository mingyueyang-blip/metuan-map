import { MapPin, RefreshCw } from 'lucide-react';
import type { SpinResult } from '../../types';

interface SpinResultCardProps {
  result: SpinResult;
  onRespin: () => void;
  onGoToMap: () => void;
}

export default function SpinResultCard({ result, onRespin, onGoToMap }: SpinResultCardProps) {
  return (
    <div className="flex flex-col items-center py-6 px-4">
      <div className="text-4xl mb-3">🎯</div>
      <h3 className="text-xl font-bold text-text-main mb-1">就吃这个！</h3>
      <div className="px-5 py-3 bg-primary-soft rounded-card mb-2">
        <span className="text-lg font-bold text-primary-hover">{result.subcategory}</span>
      </div>
      <p className="text-sm text-text-secondary mb-1">{result.reason}</p>
      {result.relaxed && (
        <p className="text-xs text-primary-hover mb-4">已放宽距离范围</p>
      )}
      {!result.relaxed && <div className="mb-4" />}

      <button
        className="w-full flex items-center justify-center gap-2 py-3 bg-primary text-text-main font-medium rounded-card hover:bg-primary-hover transition-colors mb-3"
        onClick={onGoToMap}
      >
        <MapPin size={16} />
        去地图看看
      </button>
      <button
        className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-primary-hover transition-colors"
        onClick={onRespin}
      >
        <RefreshCw size={14} />
        再扭一次
      </button>
    </div>
  );
}
