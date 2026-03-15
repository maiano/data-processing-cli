import path from "path";

export function resolvePath(cwd, inputPath) {
  if (!inputPath) throw new Error("INVALID_INPUT");
  if (path.isAbsolute(inputPath)) return path.normalize(inputPath);
  return path.resolve(cwd, inputPath);
}
