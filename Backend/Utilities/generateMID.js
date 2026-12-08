import crypto from "node:crypto";
export default function generateMID() {
  return `LWG-${crypto.randomBytes(5).toString("hex").toUpperCase()}`;
}
