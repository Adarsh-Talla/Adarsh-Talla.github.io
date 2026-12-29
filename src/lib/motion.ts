export const UI_EASE_OUT = [0.23, 1, 0.32, 1] as const;
export const UI_EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
export const DRAWER_EASE = [0.32, 0.72, 0, 1] as const;

/**
 * Critically damped Apple-style default spring (bounce: 0, zero overshoot).
 * Ideal for layoutId tab pills, Recruiter Lens switches, and settling states.
 */
export const SETTLE_SPRING = {
  type: 'spring' as const,
  duration: 0.32,
  bounce: 0,
};

/**
 * Crisp tactile spring for direct press/tap response on pitch nodes.
 */
export const TACTILE_SPRING = {
  type: 'spring' as const,
  duration: 0.26,
  bounce: 0.06,
};

/**
 * Kept as alias so existing imports remain crisp and critically damped.
 */
export const TAB_SPRING = SETTLE_SPRING;
