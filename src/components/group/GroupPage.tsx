import { useState } from 'react';
import type { GroupDining, Restaurant } from '../../types';
import { schools } from '../../data/schools';
import { ChevronDown } from 'lucide-react';
import GroupHeroActions from './GroupHeroActions';
import JoinByCodeSection from './JoinByCodeSection';
import MyGroupsList from './MyGroupsList';
import GroupDetailView from './GroupDetailView';
import LaunchGroupSheet from './LaunchGroupSheet';

interface GroupPageProps {
  selectedSchool: string;
  onSchoolChange: (id: string) => void;
  myGroups: GroupDining[];
  activeGroupId: string | null;
  onSetActiveGroupId: (id: string | null) => void;
  onAddGroup: (group: GroupDining) => void;
  onJoinGroup: (code: string) => GroupDining | null;
  onUpdateGroup: (group: GroupDining) => void;
  onOpenDetail: (restaurant: Restaurant) => void;
}

type View = 'home' | 'joinCode' | 'myGroups';

export default function GroupPage({
  selectedSchool,
  onSchoolChange,
  myGroups,
  activeGroupId,
  onSetActiveGroupId,
  onAddGroup,
  onJoinGroup,
  onUpdateGroup,
  onOpenDetail,
}: GroupPageProps) {
  const [isSchoolOpen, setIsSchoolOpen] = useState(false);
  const [isLaunchOpen, setIsLaunchOpen] = useState(false);
  const [view, setView] = useState<View>('home');
  const currentSchool = schools.find((s) => s.id === selectedSchool)!;

  // If we have an active group, show detail
  const activeGroup = activeGroupId ? myGroups.find((g) => g.id === activeGroupId) : null;
  if (activeGroup) {
    return (
      <GroupDetailView
        group={activeGroup}
        onBack={() => onSetActiveGroupId(null)}
        onUpdateGroup={onUpdateGroup}
        onOpenDetail={onOpenDetail}
      />
    );
  }

  const schoolGroups = myGroups.filter((g) => g.schoolId === selectedSchool);

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <div className="sticky top-0 z-30 bg-white border-b border-border">
        <div className="flex items-center justify-between px-4 h-12">
          <div className="relative">
            <button
              className="flex items-center gap-1 text-sm font-bold text-text-main"
              onClick={() => setIsSchoolOpen(!isSchoolOpen)}
            >
              {currentSchool.name}
              <ChevronDown size={14} />
            </button>
            {isSchoolOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setIsSchoolOpen(false)} />
                <div className="absolute top-full left-0 mt-1 bg-white rounded-card shadow-lg border border-border z-20 py-1 min-w-[120px]">
                  {schools.map((s) => (
                    <button
                      key={s.id}
                      className={`w-full text-left px-3 py-2 text-sm transition-colors ${
                        s.id === selectedSchool ? 'text-primary-hover font-bold bg-primary-soft/30' : 'text-text-main hover:bg-gray-50'
                      }`}
                      onClick={() => { onSchoolChange(s.id); setIsSchoolOpen(false); }}
                    >
                      {s.name}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
          <span className="text-base font-bold text-text-main">组局</span>
          <div className="w-8" />
        </div>
      </div>

      {/* Hero actions */}
      <GroupHeroActions
        onLaunch={() => setIsLaunchOpen(true)}
        onJoinByCode={() => setView(view === 'joinCode' ? 'home' : 'joinCode')}
        onViewMyGroups={() => setView(view === 'myGroups' ? 'home' : 'myGroups')}
        myGroupCount={schoolGroups.length}
      />

      {/* Expandable sections */}
      {view === 'joinCode' && (
        <JoinByCodeSection
          onJoin={onJoinGroup}
          onJoinSuccess={(group) => {
            setView('home');
            onSetActiveGroupId(group.id);
          }}
        />
      )}

      {view === 'myGroups' && (
        <MyGroupsList
          groups={schoolGroups}
          onSelect={(id) => onSetActiveGroupId(id)}
        />
      )}

      {/* Default home: show recent groups */}
      {view === 'home' && schoolGroups.length > 0 && (
        <div className="px-4 pb-20">
          <h3 className="text-sm font-bold text-text-main mb-2">最近组局</h3>
          <div className="space-y-2">
            {schoolGroups.slice(0, 3).map((g) => (
              <button
                key={g.id}
                className="w-full flex items-center justify-between p-3 bg-white rounded-card border border-border hover:border-primary/30 transition-colors text-left"
                onClick={() => onSetActiveGroupId(g.id)}
              >
                <div>
                  <span className="text-sm font-bold text-text-main">{g.type}</span>
                  <span className="text-xs text-text-secondary ml-2">{g.date} {g.time}</span>
                </div>
                <span className="text-xs text-primary-hover">{g.members.length}/{g.headcount}人</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {view === 'home' && schoolGroups.length === 0 && (
        <div className="flex flex-col items-center py-12 text-text-secondary text-sm">
          <p>还没有组局</p>
          <p className="text-xs mt-1">发起一个或输入邀请码加入</p>
        </div>
      )}

      <LaunchGroupSheet
        isOpen={isLaunchOpen}
        onClose={() => setIsLaunchOpen(false)}
        schoolId={selectedSchool}
        onLaunch={onAddGroup}
      />
    </div>
  );
}
