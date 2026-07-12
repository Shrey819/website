const trimTrailingSlashes = (value: string) => value.replace(/\/+$/, "");

export const getSiteUrl = () => trimTrailingSlashes(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");

export const absoluteUrl = (path = "/") => {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${getSiteUrl()}${normalizedPath}`;
};
