import { randomInt, createHash } from "node:crypto";

export const generateOTP = () => randomInt(100000, 1000000).toString();
export const hashOTP = (code) =>
  createHash("sha256").update(String(code)).digest("hex");
