/**
 * Search results show about 60 characters of a page title and 160 of its
 * description; longer text is cut off with "…". These pick the longest
 * version that still fits.
 */
export const SEARCH_TITLE_MAX = 60;
export const SEARCH_DESCRIPTION_MAX = 160;

/** The full title if it fits, otherwise the shorter one (e.g. without the brand). */
export function fitSearchTitle(full: string, short: string): string {
    return full.length <= SEARCH_TITLE_MAX ? full : short;
}

/** The first candidate (longest first) that fits; failing that, the last one cut at a word. */
export function fitSearchDescription(candidates: string[]): string {
    const fits = candidates.find((text) => text.length <= SEARCH_DESCRIPTION_MAX);
    if (fits) return fits;
    const last = candidates[candidates.length - 1] || "";
    return `${last.slice(0, SEARCH_DESCRIPTION_MAX - 1).replace(/\s+\S*$/, "")}…`;
}
