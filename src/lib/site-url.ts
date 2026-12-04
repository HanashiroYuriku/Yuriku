import { site } from "@/content/site";

/** On Vercel, the real production domain is used automatically; elsewhere the content value. */
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : site.meta.url;
