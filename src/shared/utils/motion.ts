/** True when the visitor asked their device to reduce motion. */
export const prefersReducedMotion = () =>
    typeof matchMedia === 'function' &&
    matchMedia('(prefers-reduced-motion: reduce)').matches
