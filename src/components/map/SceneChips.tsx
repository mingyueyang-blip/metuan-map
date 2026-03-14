import { scenes } from '../../data/scenes';

interface SceneChipsProps {
  selectedScene: string | null;
  onSceneToggle: (id: string) => void;
}

export default function SceneChips({ selectedScene, onSceneToggle }: SceneChipsProps) {
  return (
    <div className="absolute top-2 left-0 right-0 z-10 px-3">
      <div className="flex gap-2 overflow-x-auto hide-scrollbar">
        {scenes.map((s) => {
          const isActive = selectedScene === s.id;
          return (
            <button
              key={s.id}
              className={`flex-shrink-0 px-3 py-1.5 rounded-tag text-xs font-medium transition-all shadow-sm ${
                isActive
                  ? 'bg-primary text-text-main'
                  : 'bg-white/90 text-text-secondary backdrop-blur-sm'
              }`}
              onClick={() => onSceneToggle(s.id)}
            >
              {s.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
