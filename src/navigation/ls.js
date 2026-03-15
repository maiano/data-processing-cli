import fs from "fs/promises";
import path from "path";
import { state } from "../core/state.js";
import { ERRORS } from "../utils/errors.js";

export async function ls() {
  let entries;
  try {
    entries = await fs.readdir(state.cwd);
  } catch {
    throw new Error(ERRORS.OPERATION_FAILED);
  }

  const items = await Promise.all(
    entries.map(async (entry) => {
      const fullPath = path.join(state.cwd, entry);
      const stat = await fs.stat(fullPath);

      return {
        name: entry,
        type: stat.isDirectory() ? "folder" : "file",
      };
    }),
  );

  items.sort((a, b) => {
    if (a.type !== b.type) {
      return a.type === "folder" ? -1 : 1;
    }

    return a.name.localeCompare(b.name);
  });

  for (const item of items) {
    console.log(`${item.name} [${item.type}]`);
  }
}
