import { useMemo } from 'react';
import type { Restaurant } from '../../types';
import { schools } from '../../data/schools';
import { restaurants as allRestaurants } from '../../data/restaurants';
import { scenes } from '../../data/scenes';

interface MapHeroProps {
  selectedSchool: string;
  restaurants: Restaurant[];
  highlightedId: string | null;
  selectedScene: string | null;
  onMarkerClick: (restaurant: Restaurant) => void;
}

export default function MapHero({
  selectedSchool,
  restaurants,
  highlightedId,
  selectedScene,
  onMarkerClick,
}: MapHeroProps) {
  const currentSchool = schools.find((s) => s.id === selectedSchool)!;
  const filteredIds = new Set(restaurants.map((r) => r.id));

  // Pick 2 bubble markers from the 3 candidates, prefer scene-matching
  const bubbleMarkers = useMemo(() => {
    const candidates = allRestaurants.filter(
      (r) => r.schoolId === selectedSchool && r.featuredLevel === 'bubble'
    );
    if (!selectedScene) return candidates.slice(0, 2);

    const scene = scenes.find((s) => s.id === selectedScene);
    if (!scene) return candidates.slice(0, 2);

    // Sort by scene relevance, pick top 2
    const sorted = [...candidates].sort((a, b) => {
      const scoreA = (a.scenes.includes(selectedScene) ? 10 : 0) + (scene.relatedCategories.includes(a.category) ? 5 : 0);
      const scoreB = (b.scenes.includes(selectedScene) ? 10 : 0) + (scene.relatedCategories.includes(b.category) ? 5 : 0);
      return scoreB - scoreA;
    });
    return sorted.slice(0, 2);
  }, [selectedSchool, selectedScene]);

  const bubbleIds = new Set(bubbleMarkers.map((r) => r.id));

  // Viewport transform based on school
  const viewBox = (() => {
    const cx = currentSchool.center.x;
    const cy = currentSchool.center.y;
    return `${cx - 120} ${cy - 100} 240 200`;
  })();

  return (
    <div className="w-full bg-gray-50" style={{ height: '50vh' }}>
      <svg viewBox={viewBox} className="w-full h-full" preserveAspectRatio="xMidYMid meet">
        {/* Background grid */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E5E7EB" strokeWidth="0.3" />
          </pattern>
        </defs>
        <rect width="500" height="400" fill="url(#grid)" />

        {/* School zone background */}
        {schools.map((s) => (
          <g key={s.id}>
            <circle
              cx={s.center.x}
              cy={s.center.y}
              r={70}
              fill={s.id === selectedSchool ? '#FFF4CC' : '#F3F4F6'}
              opacity={s.id === selectedSchool ? 0.4 : 0.2}
            />
            <text
              x={s.center.x}
              y={s.center.y + 55}
              textAnchor="middle"
              className="text-[8px]"
              fill={s.id === selectedSchool ? '#FFBE1A' : '#9CA3AF'}
            >
              {s.name}
            </text>
          </g>
        ))}

        {/* Regular markers (non-bubble, current school) */}
        {allRestaurants
          .filter((r) => r.schoolId === selectedSchool && !bubbleIds.has(r.id))
          .map((r) => {
            const inResults = filteredIds.has(r.id);
            const isHighlighted = r.id === highlightedId;
            return (
              <g key={r.id} onClick={() => onMarkerClick(r)} className="cursor-pointer">
                <circle
                  cx={r.coordinates.x}
                  cy={r.coordinates.y}
                  r={isHighlighted ? 6 : 4}
                  fill={inResults ? '#FFC83D' : '#D1D5DB'}
                  stroke={isHighlighted ? '#FFBE1A' : 'white'}
                  strokeWidth={isHighlighted ? 2 : 1}
                  className="transition-all duration-200"
                />
              </g>
            );
          })}

        {/* Other school markers (dimmed) */}
        {allRestaurants
          .filter((r) => r.schoolId !== selectedSchool)
          .map((r) => (
            <circle
              key={r.id}
              cx={r.coordinates.x}
              cy={r.coordinates.y}
              r={2.5}
              fill="#D1D5DB"
              opacity={0.4}
            />
          ))}

        {/* Bubble card markers */}
        {bubbleMarkers.map((r) => {
          const isHighlighted = r.id === highlightedId;
          const inResults = filteredIds.has(r.id);
          return (
            <g
              key={r.id}
              onClick={() => onMarkerClick(r)}
              className="cursor-pointer"
            >
              {/* Card background */}
              <rect
                x={r.coordinates.x - 40}
                y={r.coordinates.y - 28}
                width={80}
                height={30}
                rx={6}
                fill={isHighlighted ? '#FFF4CC' : 'white'}
                stroke={isHighlighted ? '#FFBE1A' : (inResults ? '#FFC83D' : '#E5E7EB')}
                strokeWidth={isHighlighted ? 1.5 : 0.8}
                filter="drop-shadow(0 1px 2px rgba(0,0,0,0.1))"
              />
              {/* Triangle pointer */}
              <polygon
                points={`${r.coordinates.x - 4},${r.coordinates.y + 2} ${r.coordinates.x + 4},${r.coordinates.y + 2} ${r.coordinates.x},${r.coordinates.y + 7}`}
                fill={isHighlighted ? '#FFF4CC' : 'white'}
                stroke={isHighlighted ? '#FFBE1A' : (inResults ? '#FFC83D' : '#E5E7EB')}
                strokeWidth={0.8}
              />
              {/* Store name */}
              <text
                x={r.coordinates.x}
                y={r.coordinates.y - 14}
                textAnchor="middle"
                className="text-[7px] font-bold"
                fill="#1F2329"
              >
                {r.name.length > 6 ? r.name.slice(0, 6) + '…' : r.name}
              </text>
              {/* Scene label */}
              <text
                x={r.coordinates.x}
                y={r.coordinates.y - 4}
                textAnchor="middle"
                className="text-[5px]"
                fill="#FFBE1A"
              >
                {r.sceneLabels[0] || r.heatLabel || ''}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
