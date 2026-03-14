import { useState, useCallback } from 'react';
import type { Restaurant, TabId, SpinConditions, SpinResult, GroupDining } from './types';
import { useSpin } from './hooks/useSpin';
import { groups as initialGroups } from './data/groups';

import BottomTabBar from './components/BottomTabBar';
import GachaFAB from './components/GachaFAB';
import SpinPanel from './components/spin/SpinPanel';
import type { SpinStep } from './components/spin/SpinPanel';
import RestaurantDetailSheet from './components/RestaurantDetailSheet';
import MapPage from './components/map/MapPage';
import RankingPage from './components/ranking/RankingPage';
import DealsPage from './components/deals/DealsPage';
import GroupPage from './components/group/GroupPage';

const defaultSpinConditions: SpinConditions = {
  scene: 'solo',
  budget: null,
  taste: 'any',
  distance: 'any',
};

export default function App() {
  // Global state
  const [activeTab, setActiveTab] = useState<TabId>('map');
  const [selectedSchool, setSelectedSchool] = useState('a');

  // Spin state
  const [spinPanelOpen, setSpinPanelOpen] = useState(false);
  const [spinStep, setSpinStep] = useState<SpinStep>('sceneSelect');
  const [spinConditions, setSpinConditions] = useState<SpinConditions>(defaultSpinConditions);
  const [spinResult, setSpinResult] = useState<SpinResult | null>(null);
  const [temporarySubcategoryFilter, setTemporarySubcategoryFilter] = useState<string | null>(null);

  // Detail sheet (global, any page can open)
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);
  const [isDetailSheetOpen, setIsDetailSheetOpen] = useState(false);

  // Scene (used by map page)
  const [selectedScene, setSelectedScene] = useState<string | null>('solo');

  // Group state
  const [myGroups, setMyGroups] = useState<GroupDining[]>(initialGroups);
  const [activeGroupId, setActiveGroupId] = useState<string | null>(null);

  const { spin } = useSpin({ schoolId: selectedSchool });

  // --- Detail ---
  const handleOpenDetail = useCallback((restaurant: Restaurant) => {
    setSelectedRestaurant(restaurant);
    setIsDetailSheetOpen(true);
  }, []);

  const handleCloseDetail = useCallback(() => {
    setIsDetailSheetOpen(false);
  }, []);

  // --- Spin ---
  const handleOpenSpin = useCallback(() => {
    setSpinStep('sceneSelect');
    setSpinResult(null);
    setSpinConditions(defaultSpinConditions);
    setSpinPanelOpen(true);
  }, []);

  const handleSelectSolo = useCallback(() => {
    setSpinConditions({ ...defaultSpinConditions, scene: 'solo' });
    setSpinStep('conditions');
  }, []);

  const handleSelectGroup = useCallback(() => {
    setSpinPanelOpen(false);
    setActiveTab('group');
  }, []);

  const handleSpin = useCallback(() => {
    const result = spin(spinConditions);
    setSpinResult(result);
    setSpinStep('result');
  }, [spinConditions, spin]);

  const handleRespin = useCallback(() => {
    const result = spin(spinConditions);
    setSpinResult(result);
  }, [spinConditions, spin]);

  const handleSpinGoToMap = useCallback(() => {
    if (spinResult) {
      setTemporarySubcategoryFilter(spinResult.subcategory);
    }
    setSpinPanelOpen(false);
    if (activeTab !== 'map') setActiveTab('map');
  }, [spinResult, activeTab]);

  const handleClearSpinFilter = useCallback(() => {
    setTemporarySubcategoryFilter(null);
  }, []);

  // --- Group ---
  const handleAddGroup = useCallback((group: GroupDining) => {
    setMyGroups((prev) => [group, ...prev]);
    setActiveGroupId(group.id);
  }, []);

  const handleJoinGroup = useCallback((code: string): GroupDining | null => {
    const group = myGroups.find((g) => g.inviteCode === code);
    if (!group) return null;
    if (group.members.length >= group.headcount) return null;
    return group;
  }, [myGroups]);

  const handleUpdateGroup = useCallback((updated: GroupDining) => {
    setMyGroups((prev) => prev.map((g) => (g.id === updated.id ? updated : g)));
  }, []);

  // Launch group from detail sheet
  const handleLaunchGroupFromDetail = useCallback((_restaurantName: string, _scene: string) => {
    setIsDetailSheetOpen(false);
    setActiveTab('group');
  }, []);

  return (
    <div className="min-h-screen bg-background max-w-app mx-auto relative">
      {/* Page content */}
      <div className="pb-14">
        {activeTab === 'map' && (
          <MapPage
            selectedSchool={selectedSchool}
            onSchoolChange={setSelectedSchool}
            selectedScene={selectedScene}
            onSceneChange={setSelectedScene}
            gachaCuisineId={null}
            onClearGacha={handleClearSpinFilter}
            onOpenDetail={handleOpenDetail}
            temporarySubcategoryFilter={temporarySubcategoryFilter}
            onClearSpinFilter={handleClearSpinFilter}
            onOpenSpin={handleOpenSpin}
          />
        )}
        {activeTab === 'ranking' && (
          <RankingPage
            selectedSchool={selectedSchool}
            onSchoolChange={setSelectedSchool}
            onOpenDetail={handleOpenDetail}
          />
        )}
        {activeTab === 'deals' && (
          <DealsPage selectedSchool={selectedSchool} onSchoolChange={setSelectedSchool} />
        )}
        {activeTab === 'group' && (
          <GroupPage
            selectedSchool={selectedSchool}
            onSchoolChange={setSelectedSchool}
            myGroups={myGroups}
            activeGroupId={activeGroupId}
            onSetActiveGroupId={setActiveGroupId}
            onAddGroup={handleAddGroup}
            onJoinGroup={handleJoinGroup}
            onUpdateGroup={handleUpdateGroup}
            onOpenDetail={handleOpenDetail}
          />
        )}
      </div>

      {/* Global overlays */}
      <GachaFAB onClick={handleOpenSpin} />
      <BottomTabBar activeTab={activeTab} onTabChange={setActiveTab} />

      <RestaurantDetailSheet
        restaurant={selectedRestaurant}
        isOpen={isDetailSheetOpen}
        onClose={handleCloseDetail}
        onLaunchGroup={handleLaunchGroupFromDetail}
      />

      <SpinPanel
        isOpen={spinPanelOpen}
        onClose={() => setSpinPanelOpen(false)}
        step={spinStep}
        conditions={spinConditions}
        result={spinResult}
        onConditionsChange={setSpinConditions}
        onSelectSolo={handleSelectSolo}
        onSelectGroup={handleSelectGroup}
        onSpin={handleSpin}
        onRespin={handleRespin}
        onGoToMap={handleSpinGoToMap}
      />
    </div>
  );
}
