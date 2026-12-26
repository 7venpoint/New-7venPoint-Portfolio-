// Serves a resized, modern-format copy through Netlify Image CDN (hosts allowed in netlify.toml)
export const optimized = (url: string | undefined, width: number) =>
  url && import.meta.env.PROD && /^https:\/\/(storage\.googleapis\.com\/dala-prod|eeauvpdmtvvmunyepkja\.supabase\.co\/storage)/.test(url)
    ? `/.netlify/images?url=${encodeURIComponent(url)}&w=${width}&q=75` : url;
