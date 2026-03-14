import type { ReactNode } from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  right?: ReactNode;
}

export default function SectionHeader({ title, subtitle, right }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between px-4 py-3">
      <div>
        <h3 className="text-base font-bold text-text-main">{title}</h3>
        {subtitle && <p className="text-xs text-text-secondary mt-0.5">{subtitle}</p>}
      </div>
      {right && <div className="text-sm text-text-secondary">{right}</div>}
    </div>
  );
}
