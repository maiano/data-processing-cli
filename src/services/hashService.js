import fs from "fs";
import { pipeline } from "stream/promises";
import crypto from "crypto";
import { Transform } from "stream";
import { ERRORS } from "../utils/errors.js";

const SUPPORTED = new Set(["sha256", "md5", "sha512"]);

export async function hashFile(filePath, algorithm = "sha256") {
  if (!SUPPORTED.has(algorithm)) {
    throw new Error(ERRORS.OPERATION_FAILED);
  }

  const hash = crypto.createHash(algorithm);

  try {
    await pipeline(fs.createReadStream(filePath), hash);
  } catch {
    throw new Error(ERRORS.OPERATION_FAILED);
  }

  return hash.digest("hex");
}
