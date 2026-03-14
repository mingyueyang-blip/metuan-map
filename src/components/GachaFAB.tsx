import { Dices } from 'lucide-react';

interface GachaFABProps {
  onClick: () => void;
}

export default function GachaFAB({ onClick }: GachaFABProps) {
  return (
    <button
      className="fixed right-4 bottom-20 z-50 w-14 h-14 rounded-full bg-primary shadow-lg flex items-center justify-center active:scale-95 transition-transform hover:bg-primary-hover"
      onClick={onClick}
      aria-label="吃什么"
    >
      <Dices size={24} className="text-text-main" />
    </button>
  );
}
