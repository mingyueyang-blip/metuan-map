import { ArrowLeft } from 'lucide-react';
import type { GroupDining, Restaurant } from '../../types';
import GroupInfoCard from './GroupInfoCard';
import GroupVoting from './GroupVoting';
import GroupDeals from './GroupDeals';
import GroupFinalPlan from './GroupFinalPlan';

interface GroupDetailViewProps {
  group: GroupDining;
  onBack: () => void;
  onUpdateGroup: (group: GroupDining) => void;
  onOpenDetail: (restaurant: Restaurant) => void;
}

export default function GroupDetailView({
  group,
  onBack,
  onUpdateGroup,
  onOpenDetail,
}: GroupDetailViewProps) {
  const currentUser = group.creatorName;
  const showVoting = group.enableVoting && group.status !== 'decided' && group.status !== 'done';
  const showShopRecommendation = !group.enableVoting || group.status === 'decided' || group.status === 'done';

  const handleConfirmShop = (shopId: string) => {
    onUpdateGroup({ ...group, confirmedShopId: shopId, status: 'decided' });
  };

  const handleEndVoting = (updated: GroupDining) => {
    onUpdateGroup(updated);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b border-border">
        <div className="flex items-center px-4 h-12">
          <button
            className="flex items-center gap-1 text-sm text-text-secondary hover:text-text-main transition-colors"
            onClick={onBack}
          >
            <ArrowLeft size={18} />
            返回
          </button>
          <span className="flex-1 text-center text-base font-bold text-text-main">
            组局详情
          </span>
          <div className="w-12" />
        </div>
      </div>

      <div className="px-4 py-4 space-y-4 pb-20">
        {/* 1. Info card (always) */}
        <GroupInfoCard group={group} />

        {/* 2. Voting section (if enabled and not yet decided) */}
        {showVoting && (
          <div className="bg-white rounded-card border border-border p-4">
            <GroupVoting
              group={group}
              currentUser={currentUser}
              onVote={onUpdateGroup}
              onEndVoting={handleEndVoting}
            />
          </div>
        )}

        {/* 3. Shop recommendations (once voting is done or voting disabled) */}
        {showShopRecommendation && (
          <div className="bg-white rounded-card border border-border p-4">
            <GroupFinalPlan
              group={group}
              onConfirmShop={handleConfirmShop}
              onOpenDetail={onOpenDetail}
            />
          </div>
        )}

        {/* 4. Deals section (always if preferences set) */}
        {(group.preferRideCoupon || group.preferGroupDeal) && (
          <div className="bg-white rounded-card border border-border p-4">
            <GroupDeals
              preferRideCoupon={group.preferRideCoupon}
              preferGroupDeal={group.preferGroupDeal}
            />
          </div>
        )}
      </div>
    </div>
  );
}
