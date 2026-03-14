import { useState } from 'react';
import type { GroupDining } from '../../types';

interface JoinByCodeSectionProps {
  onJoin: (code: string) => GroupDining | null;
  onJoinSuccess: (group: GroupDining) => void;
}

export default function JoinByCodeSection({ onJoin, onJoinSuccess }: JoinByCodeSectionProps) {
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = () => {
    const trimmed = code.trim();
    if (trimmed.length !== 6) {
      setError('请输入6位邀请码');
      return;
    }
    const group = onJoin(trimmed);
    if (!group) {
      // Try to determine error type
      setError('邀请码不存在或组局已满员');
      return;
    }
    setError(null);
    onJoinSuccess(group);
  };

  return (
    <div className="px-4 py-4">
      <h3 className="text-sm font-bold text-text-main mb-3">输入邀请码加入</h3>
      <div className="flex gap-2">
        <input
          type="text"
          maxLength={6}
          placeholder="输入6位邀请码"
          className="flex-1 px-3 py-2.5 bg-gray-50 rounded-card border border-border text-sm text-text-main placeholder:text-text-secondary/50 focus:outline-none focus:border-primary"
          value={code}
          onChange={(e) => {
            setCode(e.target.value.replace(/\D/g, ''));
            setError(null);
          }}
        />
        <button
          className="px-4 py-2.5 bg-primary text-text-main text-sm font-medium rounded-card hover:bg-primary-hover transition-colors"
          onClick={handleSubmit}
        >
          加入
        </button>
      </div>
      {error && (
        <p className="mt-2 text-xs text-red-500">{error}</p>
      )}
    </div>
  );
}
