import { useState, useMemo } from 'react';
import { Check, Crown, Lock } from 'lucide-react';
import type { GroupDining } from '../../types';
import { generateVotingCandidates } from '../../hooks/useGroupRecommend';

interface GroupVotingProps {
  group: GroupDining;
  currentUser: string;
  onVote: (group: GroupDining) => void;
  onEndVoting: (group: GroupDining) => void;
}

const MAX_PICKS = 2;

export default function GroupVoting({ group, currentUser, onVote, onEndVoting }: GroupVotingProps) {
  const myVotes = group.votes[currentUser] || [];
  const [selected, setSelected] = useState<string[]>(myVotes);
  const hasVoted = currentUser in group.votes;
  const isCreator = currentUser === group.creatorName;

  // Get voting candidates (rule-based 4-6)
  const candidates = useMemo(() => {
    if (group.votingCandidates && group.votingCandidates.length > 0) {
      return group.votingCandidates;
    }
    return generateVotingCandidates(group);
  }, [group]);

  // Tally votes
  const tally = useMemo(() => {
    const t: Record<string, number> = {};
    candidates.forEach((sub) => { t[sub] = 0; });
    Object.values(group.votes).forEach((picks) => {
      picks.forEach((sub) => {
        if (sub in t) t[sub] = (t[sub] || 0) + 1;
      });
    });
    return t;
  }, [group.votes, candidates]);

  const totalVoters = Object.keys(group.votes).length;
  const maxVotes = Math.max(...Object.values(tally), 0);
  const leadingSub = maxVotes > 0
    ? candidates.find((sub) => tally[sub] === maxVotes) || null
    : null;
  const allVoted = totalVoters >= group.members.length;

  const toggle = (sub: string) => {
    if (hasVoted) return;
    setSelected((prev) => {
      if (prev.includes(sub)) return prev.filter((s) => s !== sub);
      if (prev.length >= MAX_PICKS) return prev;
      return [...prev, sub];
    });
  };

  const handleSubmit = () => {
    const updated: GroupDining = {
      ...group,
      votes: { ...group.votes, [currentUser]: selected },
      votingCandidates: candidates,
    };
    onVote(updated);
  };

  const handleEndVoting = () => {
    if (!leadingSub) return;
    const updated: GroupDining = {
      ...group,
      votingResult: leadingSub,
      status: 'decided',
    };
    onEndVoting(updated);
  };

  return (
    <div>
      {/* Step header */}
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-bold rounded-tag">
            第1步
          </span>
          <h4 className="text-sm font-bold text-text-main">菜系投票</h4>
        </div>
        <span className="text-xs text-text-secondary">
          已有{totalVoters}人投 · 每人最多{MAX_PICKS}个
        </span>
      </div>

      {/* All voted hint */}
      {allVoted && isCreator && (
        <div className="mb-3 px-3 py-2 bg-green-50 border border-green-200 rounded-card">
          <p className="text-xs text-green-700 font-medium">
            所有人已投票，可以结束投票了
          </p>
        </div>
      )}

      {/* Candidate cards */}
      <div className="space-y-2 mb-3">
        {candidates.map((sub) => {
          const votes = tally[sub] || 0;
          const isLeading = leadingSub === sub && maxVotes > 0;
          const isSelected = selected.includes(sub);
          const barWidth = maxVotes > 0 ? (votes / group.members.length) * 100 : 0;

          return (
            <button
              key={sub}
              className={`relative w-full flex items-center gap-3 p-3 rounded-card border transition-all text-left overflow-hidden ${
                isSelected
                  ? 'border-primary bg-primary-soft/40'
                  : isLeading
                  ? 'border-primary/40 bg-primary-soft/20'
                  : 'border-border bg-white hover:border-primary/20'
              } ${hasVoted ? 'cursor-default' : ''}`}
              onClick={() => toggle(sub)}
              disabled={hasVoted}
            >
              {/* Vote bar background */}
              <div
                className="absolute left-0 top-0 bottom-0 bg-primary/8 transition-all duration-500"
                style={{ width: `${barWidth}%` }}
              />

              <div className="relative flex items-center gap-3 flex-1 min-w-0">
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                    isSelected ? 'border-primary bg-primary' : 'border-border'
                  }`}
                >
                  {isSelected && <Check size={12} className="text-white" />}
                </div>

                <span className="text-sm font-medium text-text-main">{sub}</span>

                {isLeading && (
                  <span className="flex items-center gap-0.5 px-1.5 py-0.5 bg-primary/20 text-primary-hover text-[10px] font-bold rounded-tag">
                    <Crown size={10} />
                    领先
                  </span>
                )}
              </div>

              <span className="relative text-sm font-bold text-text-main">
                {votes}<span className="text-xs font-normal text-text-secondary ml-0.5">票</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Submit / End voting */}
      {!hasVoted ? (
        <button
          className="w-full py-2.5 bg-primary text-text-main text-sm font-medium rounded-card hover:bg-primary-hover transition-colors disabled:opacity-50"
          onClick={handleSubmit}
          disabled={selected.length === 0}
        >
          提交投票 ({selected.length}/{MAX_PICKS})
        </button>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs text-text-secondary justify-center">
            <Lock size={12} />
            你已投票
          </div>
          {isCreator && totalVoters > 0 && (
            <button
              className="w-full py-2.5 bg-primary text-text-main text-sm font-medium rounded-card hover:bg-primary-hover transition-colors"
              onClick={handleEndVoting}
            >
              结束投票 · 确认「{leadingSub}」
            </button>
          )}
        </div>
      )}
    </div>
  );
}
