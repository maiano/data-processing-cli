import { pipeline } from "stream/promises";
import { Transform } from "stream";
import fs from "fs";
import { ERRORS } from "../utils/errors.js";

const WHITESPACE = /\s/;

export async function countFileStats(filePath) {
  let inWord = false;
  let lastChar = null;
  const stats = {
    lines: 0,
    words: 0,
    characters: 0,
  };

  const counter = new Transform({
    transform(chunk, _enc, done) {
      const str = chunk.toString("utf8");

      for (const char of str) {
        stats.characters++;
        lastChar = char;

        if (char === "\n") {
          stats.lines++;
        }

        if (WHITESPACE.test(char)) {
          inWord = false;
        } else {
          if (!inWord) {
            stats.words++;
            inWord = true;
          }
        }
      }

      done();
    },
  });

  try {
    await pipeline(
      fs.createReadStream(filePath, { encoding: "utf8" }),
      counter,
    );
  } catch {
    throw new Error(ERRORS.OPERATION_FAILED);
  }

  if (stats.characters > 0 && lastChar !== "\n") {
    stats.lines++;
  }

  return {
    lines: stats.lines,
    words: stats.words,
    characters: stats.characters,
  };
}
