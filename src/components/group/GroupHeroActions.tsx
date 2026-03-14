import { Plus, KeyRound, Users } from 'lucide-react';

interface GroupHeroActionsProps {
  onLaunch: () => void;
  onJoinByCode: () => void;
  onViewMyGroups: () => void;
  myGroupCount: number;
}

export default function GroupHeroActions({
  onLaunch,
  onJoinByCode,
  onViewMyGroups,
  myGroupCount,
}: GroupHeroActionsProps) {
  return (
    <div className="grid grid-cols-3 gap-3 px-4 py-4">
      <button
        className="flex flex-col items-center gap-2 p-4 bg-primary rounded-card hover:bg-primary-hover transition-colors"
        onClick={onLaunch}
      >
        <Plus size={24} className="text-text-main" />
        <span className="text-xs font-bold text-text-main">发起组局</span>
      </button>
      <button
        className="flex flex-col items-center gap-2 p-4 bg-primary-soft rounded-card border border-primary/20 hover:bg-primary-soft/80 transition-colors"
        onClick={onJoinByCode}
      >
        <KeyRound size={24} className="text-primary-hover" />
        <span className="text-xs font-bold text-text-main">输入邀请码</span>
      </button>
      <button
        className="relative flex flex-col items-center gap-2 p-4 bg-primary-soft rounded-card border border-primary/20 hover:bg-primary-soft/80 transition-colors"
        onClick={onViewMyGroups}
      >
        <Users size={24} className="text-primary-hover" />
        <span className="text-xs font-bold text-text-main">我的组局</span>
        {myGroupCount > 0 && (
          <span className="absolute top-2 right-2 min-w-[18px] h-[18px] flex items-center justify-center bg-red-500 text-white text-[10px] font-bold rounded-full px-1">
            {myGroupCount}
          </span>
        )}
      </button>
    </div>
  );
}
