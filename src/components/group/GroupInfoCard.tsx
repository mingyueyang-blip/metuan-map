import { useState } from 'react';
import { Clock, Users, Wallet, Copy, Check } from 'lucide-react';
import type { GroupDining } from '../../types';

interface GroupInfoCardProps {
  group: GroupDining;
}

export default function GroupInfoCard({ group }: GroupInfoCardProps) {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(group.inviteCode).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white rounded-card border border-border p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-base font-bold text-text-main">{group.type}</h3>
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-text-secondary">邀请码</span>
          <span className="text-sm font-bold text-primary-hover tracking-wider">{group.inviteCode}</span>
          <button onClick={copyCode} className="p-1 hover:bg-gray-50 rounded transition-colors">
            {copied ? <Check size={14} className="text-green-500" /> : <Copy size={14} className="text-text-secondary" />}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-3">
        <div className="flex items-center gap-1.5 text-sm text-text-secondary">
          <Clock size={14} />
          <span>{group.date} {group.time}</span>
        </div>
        <div className="flex items-center gap-1.5 text-sm text-text-secondary">
          <Wallet size={14} />
          <span>{group.budget}</span>
        </div>
        <div className="flex items-center gap-1.5 text-sm text-text-secondary">
          <Users size={14} />
          <span>{group.members.length}/{group.headcount}</span>
        </div>
      </div>

      {/* Members */}
      <div className="flex flex-wrap gap-1.5">
        {group.members.map((m) => (
          <span key={m} className="px-2 py-0.5 bg-primary-soft/50 text-xs text-text-main rounded-tag">
            {m === group.creatorName ? `👑 ${m}` : m}
          </span>
        ))}
        {Array.from({ length: group.headcount - group.members.length }).map((_, i) => (
          <span key={`empty-${i}`} className="px-2 py-0.5 bg-gray-50 text-xs text-text-secondary rounded-tag border border-dashed border-border">
            空位
          </span>
        ))}
      </div>
    </div>
  );
}
