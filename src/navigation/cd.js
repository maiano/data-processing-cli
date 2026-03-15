import fs from "fs/promises";
import { state } from "../core/state.js";
import { resolvePath } from "../utils/pathResolver.js";
import { ERRORS } from "../utils/errors.js";

export async function cd(args) {
  const target = args._[0];

  if (!target) {
    throw new Error(ERRORS.INVALID_INPUT);
  }

  const resolved = resolvePath(state.cwd, target);

  let stat;

  try {
    stat = await fs.stat(resolved);
  } catch {
    throw new Error(ERRORS.OPERATION_FAILED);
  }

  if (!stat.isDirectory()) {
    throw new Error(ERRORS.OPERATION_FAILED);
  }

  state.cwd = resolved;
}
