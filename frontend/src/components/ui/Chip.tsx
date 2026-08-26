import React from 'react';

type ChipVariant = 'Hard' | 'Moderate' | 'Easy';

interface ChipProps {
  variant: ChipVariant;
}

export const Chip: React.FC<ChipProps> = ({ variant }) => {
  let bgColorClass = '';
  switch (variant) {
    case 'Hard':
      bgColorClass = 'bg-secondary';
      break;
    case 'Moderate':
      bgColorClass = 'bg-surface-tint';
      break;
    case 'Easy':
      bgColorClass = 'bg-outline'; // Earth brown outline or similar, according to DESIGN.md it's Earth Brown background. We'll use bg-outline as a fallback if not specifically defined in tailwind colors, or maybe bg-tertiary-fixed. Let's stick to what's defined in DESIGN.md: Earth Brown. In the config, outline is Earth Brown-ish (#72796e) or tertiary (#3a3933). Let's use bg-tertiary.
      break;
  }

  return (
    <span className={`${bgColorClass} text-white font-caption text-caption px-3 py-1 rounded-full uppercase tracking-wider font-bold`}>
      {variant}
    </span>
  );
};
