type ProductKey =
  | "single"
  | "couples"
  | "premium_single"
  | "premium_couples";

const URLS: Record<ProductKey, string | undefined> = {
  single: process.env.THRIVECART_SINGLE_URL_LIVE,
  couples: process.env.THRIVECART_COUPLES_URL_LIVE,
  premium_single: process.env.THRIVECART_PREMIUM_SINGLE_URL_LIVE,
  premium_couples: process.env.THRIVECART_PREMIUM_COUPLES_URL_LIVE,
};

export function checkoutHref(product: ProductKey, fallbackPath: string = "/checkout"): string {
  const url = URLS[product];
  if (url && url.length > 0) return url;
  const base = process.env.NEXT_PUBLIC_BASE_URL ?? "";
  return base ? `${base}${fallbackPath}` : fallbackPath;
}


