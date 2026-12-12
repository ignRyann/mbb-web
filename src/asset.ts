/**
 * Path to a file in public/, respecting the site's base path
 * (e.g. "/mbb-web/" on GitHub Pages, "/" locally).
 */
export const asset = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, "");
