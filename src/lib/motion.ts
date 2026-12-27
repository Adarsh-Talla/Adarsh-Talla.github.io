export const UI_EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const UI_EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
export const DRAWER_EASE = [0.32, 0.72, 0, 1] as const;

export const TACTILE_SPRING = {
  type: 'spring' as const,
  duration: 0.36,
  bounce: 0.1,
};

export const TAB_SPRING = {
  type: 'spring' as const,
  duration: 0.28,
  bounce: 0.08,
};
