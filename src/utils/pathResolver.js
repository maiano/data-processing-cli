import path from "path";
import { ERRORS } from "./errors.js";

export function resolvePath(cwd, inputPath) {
  if (!inputPath) throw new Error(ERRORS.INVALID_INPUT);
  if (path.isAbsolute(inputPath)) return path.normalize(inputPath);
  return path.resolve(cwd, inputPath);
}
