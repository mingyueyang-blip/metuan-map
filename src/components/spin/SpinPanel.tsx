import { User, Users } from 'lucide-react';
import type { SpinConditions, SpinResult } from '../../types';
import BottomSheet from '../BottomSheet';
import SpinConditionForm from './SpinConditionForm';
import SpinResultCard from './SpinResultCard';

export type SpinStep = 'sceneSelect' | 'conditions' | 'result';

interface SpinPanelProps {
  isOpen: boolean;
  onClose: () => void;
  step: SpinStep;
  conditions: SpinConditions;
  result: SpinResult | null;
  onConditionsChange: (c: SpinConditions) => void;
  onSelectSolo: () => void;
  onSelectGroup: () => void;
  onSpin: () => void;
  onRespin: () => void;
  onGoToMap: () => void;
}

export default function SpinPanel({
  isOpen,
  onClose,
  step,
  conditions,
  result,
  onConditionsChange,
  onSelectSolo,
  onSelectGroup,
  onSpin,
  onRespin,
  onGoToMap,
}: SpinPanelProps) {
  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} maxHeight="85vh">
      <div className="text-center mb-4">
        <h2 className="text-lg font-bold text-text-main">🎰 扭一下</h2>
        <p className="text-xs text-text-secondary mt-0.5">不知道吃什么？让我帮你选</p>
      </div>

      {/* Step 1: 两个大入口 */}
      {step === 'sceneSelect' && (
        <div className="px-1 space-y-3">
          <button
            className="w-full flex items-center gap-4 px-5 py-5 bg-primary rounded-card hover:bg-primary-hover transition-colors text-left"
            onClick={onSelectSolo}
          >
            <div className="w-12 h-12 rounded-full bg-white/30 flex items-center justify-center flex-shrink-0">
              <User size={24} className="text-text-main" />
            </div>
            <div>
              <span className="text-base font-bold text-text-main">自己吃</span>
              <p className="text-xs text-text-main/70 mt-0.5">帮你挑一个菜系，直达地图看店</p>
            </div>
          </button>

          <button
            className="w-full flex items-center gap-4 px-5 py-5 bg-primary-soft rounded-card border border-primary/20 hover:bg-primary-soft/80 transition-colors text-left"
            onClick={onSelectGroup}
          >
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              <Users size={24} className="text-primary-hover" />
            </div>
            <div>
              <span className="text-base font-bold text-text-main">多人聚餐</span>
              <p className="text-xs text-text-secondary mt-0.5">去组局，大家投票决定吃什么</p>
            </div>
          </button>
        </div>
      )}

      {/* Step 2: 自己吃 → 条件选择 */}
      {step === 'conditions' && (
        <>
          <SpinConditionForm conditions={conditions} onChange={onConditionsChange} />
          <div className="mt-2 px-1">
            <button
              className="w-full py-3 bg-primary text-text-main font-bold rounded-card hover:bg-primary-hover transition-colors text-base"
              onClick={onSpin}
            >
              扭！
            </button>
          </div>
        </>
      )}

      {/* Step 3: 结果 */}
      {step === 'result' && result && (
        <SpinResultCard
          result={result}
          onRespin={onRespin}
          onGoToMap={onGoToMap}
        />
      )}
    </BottomSheet>
  );
}
