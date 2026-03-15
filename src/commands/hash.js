import fs from "fs/promises";
import path from "path";
import { resolvePath } from "../utils/pathResolver.js";
import { ERRORS } from "../utils/errors.js";
import { state } from "../core/state.js";
import { hashFile } from "../services/hashService.js";

export async function hash(args) {
  const input = args.input;
  const algorithm = args.algorithm || "sha256";

  if (!input) {
    throw new Error(ERRORS.INVALID_INPUT);
  }

  const filePath = resolvePath(state.cwd, input);

  const digest = await hashFile(filePath, algorithm);

  console.log(`${algorithm}: ${digest}`);

  if (args.save) {
    const fileName = path.basename(filePath);
    const dir = path.dirname(filePath);

    const hashPath = path.join(dir, `${fileName}.${algorithm}`);

    try {
      await fs.writeFile(hashPath, digest);
    } catch {
      throw new Error(ERRORS.OPERATION_FAILED);
    }
  }
}
