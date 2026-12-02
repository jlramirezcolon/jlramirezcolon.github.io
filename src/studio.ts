// Studio launches on a fixed date. Before it, the Studio menu item and every /studio/ page
// are left out of the build entirely, so their addresses return 404 and nothing can leak.
// A scheduled run in .github/workflows/deploy.yml rebuilds the site just after the launch.
// To preview locally before then: STUDIO_PREVIEW=1 npm run dev (or npm run build).
export const STUDIO_LAUNCH = new Date('2026-12-21T05:00:00Z'); // midnight, Dec 21, Atlanta time

export const studioLive: boolean =
  Date.now() >= STUDIO_LAUNCH.getTime() || process.env.STUDIO_PREVIEW === '1';

// Studio entries, newest first. `slug` becomes /studio/<slug>/ — never change a published
// slug: printed QR codes point at these addresses.
export const studioEntries = [{ slug: 'bits' }] as const;
