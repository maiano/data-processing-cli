import { resolvePath } from "../utils/pathResolver.js";
import { ERRORS } from "../utils/errors.js";
import { state } from "../core/state.js";
import { jsonToCsvStream } from "../services/csvService.js";

export async function jsonToCsv(args) {
  const { input, output } = args;

  if (!input || !output) {
    throw new Error(ERRORS.INVALID_INPUT);
  }

  const inputPath = resolvePath(state.cwd, input);
  const outputPath = resolvePath(state.cwd, output);

  await jsonToCsvStream(inputPath, outputPath);
}
