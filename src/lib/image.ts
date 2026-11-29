export const PLACEHOLDER_IMAGE = "/placeholder-image.svg";

/**
 * O seed grava `image_url` como literal de array do Postgres (`{"https://..."}`).
 * Extrai a primeira URL válida; cai no placeholder se não houver.
 */
export const getProductImageUrl = (raw: string | null | undefined): string => {
  if (!raw) return PLACEHOLDER_IMAGE;
  const match = raw.match(/https?:\/\/[^"}\s,]+/);
  if (match) return match[0];
  return raw.startsWith("/") ? raw : PLACEHOLDER_IMAGE;
};
