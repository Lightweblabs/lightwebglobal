// JSON data-URL uploads used by the existing frontend.
export function parseUpload(value, { imagesOnly = false, maxBytes = 8 * 1024 * 1024 } = {}) {
  if (typeof value !== "string") return null;
  const match = value.match(/^data:(application\/pdf|image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/]+={0,2})$/);
  if (!match || (imagesOnly && !match[1].startsWith("image/"))) return null;
  if (match[2].length > Math.ceil(maxBytes / 3) * 4) return null;
  const bytes = Buffer.from(match[2], "base64");
  if (!bytes.length || bytes.length > maxBytes || bytes.toString("base64") !== match[2]) return null;
  return { data: value, mime: match[1], bytes };
}
