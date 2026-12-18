const DEFAULT_SITE_URL = "https://keng-portfolio-theta.vercel.app";

export function getSiteUrl(): URL {
  const value = process.env.SITE_URL || DEFAULT_SITE_URL;
  try {
    const url = new URL(value);
    if ((url.protocol !== "https:" && url.protocol !== "http:") || url.username || url.password) {
      throw new Error();
    }
    return new URL(url.origin);
  } catch {
    throw new Error("SITE_URL must be an absolute HTTP(S) URL without credentials.");
  }
}
