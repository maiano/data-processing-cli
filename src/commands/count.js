import { resolvePath } from "../utils/pathResolver.js";
import { ERRORS } from "../utils/errors.js";
import { state } from "../core/state.js";
import { countFileStats } from "../services/countService.js";

export async function count(args) {
  const input = args.input;

  if (!input) {
    throw new Error(ERRORS.INVALID_INPUT);
  }

  const filePath = resolvePath(state.cwd, input);

  const stats = await countFileStats(filePath);

  console.log(`Lines: ${stats.lines}`);
  console.log(`Words: ${stats.words}`);
  console.log(`Characters: ${stats.characters}`);
}
