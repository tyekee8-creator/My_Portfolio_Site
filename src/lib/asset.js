/** Resolve a file in /public against the configured Vite base path (works on GitHub Pages). */
export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
