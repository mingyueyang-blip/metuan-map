import { ChevronRight, Users } from 'lucide-react';
import type { GroupDining } from '../../types';

interface MyGroupsListProps {
  groups: GroupDining[];
  onSelect: (id: string) => void;
}

const statusLabels: Record<GroupDining['status'], string> = {
  waiting: '等人中',
  voting: '投票中',
  decided: '已决定',
  done: '已结束',
};

const statusColors: Record<GroupDining['status'], string> = {
  waiting: 'bg-yellow-100 text-yellow-700',
  voting: 'bg-blue-100 text-blue-700',
  decided: 'bg-green-100 text-green-700',
  done: 'bg-gray-100 text-gray-500',
};

export default function MyGroupsList({ groups, onSelect }: MyGroupsListProps) {
  if (groups.length === 0) {
    return (
      <div className="px-4 py-8 text-center text-sm text-text-secondary">
        <p>还没有组局</p>
        <p className="text-xs mt-1">发起一个或输入邀请码加入</p>
      </div>
    );
  }

  return (
    <div className="px-4 py-2">
      <h3 className="text-sm font-bold text-text-main mb-3">我的组局</h3>
      <div className="space-y-2">
        {groups.map((g) => (
          <button
            key={g.id}
            className="w-full flex items-center gap-3 p-3 bg-white rounded-card border border-border hover:border-primary/30 transition-colors text-left"
            onClick={() => onSelect(g.id)}
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-bold text-text-main">{g.type}</span>
                <span className={`px-1.5 py-0.5 text-[10px] font-medium rounded-tag ${statusColors[g.status]}`}>
                  {statusLabels[g.status]}
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs text-text-secondary">
                <span>{g.date} {g.time}</span>
                <span>{g.budget}</span>
                <span className="flex items-center gap-0.5">
                  <Users size={10} />
                  {g.members.length}/{g.headcount}
                </span>
              </div>
            </div>
            <ChevronRight size={16} className="text-text-secondary flex-shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}
