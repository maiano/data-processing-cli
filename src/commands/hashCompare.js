import fs from "fs/promises";
import { resolvePath } from "../utils/pathResolver.js";
import { ERRORS } from "../utils/errors.js";
import { state } from "../core/state.js";
import { hashFile } from "../services/hashService.js";

export async function hashCompare(args) {
  const input = args.input;
  const hashPathArg = args.hash;
  const algorithm = args.algorithm || "sha256";

  if (!input || !hashPathArg) {
    throw new Error(ERRORS.INVALID_INPUT);
  }

  const filePath = resolvePath(state.cwd, input);
  const hashFilePath = resolvePath(state.cwd, hashPathArg);

  let actualHash;
  try {
    actualHash = await hashFile(filePath, algorithm);
  } catch {
    throw new Error(ERRORS.OPERATION_FAILED);
  }

  let expectedHash;

  try {
    expectedHash = await fs.readFile(hashFilePath, "utf8");
  } catch {
    throw new Error(ERRORS.OPERATION_FAILED);
  }

  expectedHash = expectedHash.trim().toLowerCase();

  if (actualHash.toLowerCase() === expectedHash) {
    console.log("OK");
  } else {
    console.log("MISMATCH");
  }
}
