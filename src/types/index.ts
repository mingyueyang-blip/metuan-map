export interface School {
  id: string;
  name: string;
  description: string;
  center: { x: number; y: number };
}

export interface Restaurant {
  id: string;
  schoolId: string;
  name: string;
  category: string;
  subcategory: string;
  cuisine: string;
  avgPrice: number;
  distance: number;
  walkTime: number;
  tags: string[];
  scenes: string[];
  rating: number;
  recommendation: string;
  signatureDishes: string[];
  hours: string;
  benefits?: string;
  coordinates: { x: number; y: number };
  featuredLevel: 'bubble' | 'normal';
  sceneLabels: string[];
  heatLabel?: string;
}

export interface Scene {
  id: string;
  name: string;
  icon: string;
  description: string;
  relatedCategories: string[];
  defaultTags: string[];
}

export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterCategory {
  key: string;
  label: string;
  options: FilterOption[];
}

export interface GachaCuisine {
  id: string;
  name: string;
  icon: string;
  color: string;
  relatedCategories: string[];
}

export interface SelectedFilters {
  distance: string | null;
  budget: string | null;
  category: string | null;
  tags: string[];
}

export type TabId = 'map' | 'ranking' | 'deals' | 'group';

export interface Deal {
  id: string;
  platform: '美团' | '滴滴' | '校园福利' | '推荐';
  title: string;
  discount: string;
  scope: string;
  tags: string[];
  ctaText: string;
  imageColor: string;
  description: string;
  restaurantId?: string;
  groupCompatible?: boolean;
}

export interface GroupDining {
  id: string;
  type: string;
  time: string;
  date: string;
  schoolId: string;
  budget: string;
  headcount: number;
  enableVoting: boolean;
  preferRideCoupon: boolean;
  preferGroupDeal: boolean;
  inviteCode: string;
  creatorName: string;
  status: 'waiting' | 'voting' | 'decided' | 'done';
  members: string[];
  votes: Record<string, string[]>;
  votingResult?: string;
  votingCandidates?: string[];
  confirmedShopId?: string;
}

// Spin (扭一下)
export type TastePreference = 'heavy' | 'light' | 'any';
export type DistancePreference = '5' | '10' | 'any';

export interface SpinConditions {
  scene: string | null;
  budget: string | null;
  taste: TastePreference;
  distance: DistancePreference;
}

export interface SpinResult {
  subcategory: string;
  reason: string;
  relaxed?: boolean;
}

export interface ShortReview {
  id: string;
  restaurantId: string;
  content: string;
  author: string;
  date: string;
}

export interface HeatSignal {
  restaurantId: string;
  label: string;
}
