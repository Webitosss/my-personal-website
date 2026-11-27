/**
 * Feature flags.
 *
 * Persona Mode is specified in `specs/001-personal-portfolio/spec.md` (US-5) but
 * ships later. While the flag is false the header renders no toggle, so the site
 * never shows a button that does nothing.
 */
export const features = {
  personaMode: false,
} as const;
