import path from "path";
import { state } from "../core/state.js";

export async function up() {
  const parent = path.dirname(state.cwd);

  if (parent !== state.cwd) {
    state.cwd = parent;
  }
}
