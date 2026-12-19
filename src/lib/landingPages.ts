// One-screen ad landing pages with no site menu, banner, footer or help widget
// (HideOnAdPages). Only /go/... pages; the free resource pages keep the menu.
export function isLandingPath(pathname: string | null): boolean {
  return !!pathname && pathname.startsWith('/go/');
}
