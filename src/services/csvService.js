import fs from "fs";
import fsp from "fs/promises";
import { Readable, Transform } from "stream";
import { pipeline } from "stream/promises";
import { ERRORS } from "../utils/errors.js";

function buildObject(headers, line) {
  const values = line.split(",");
  const obj = {};
  headers.forEach((h, i) => {
    obj[h] = values[i] ?? "";
  });
  return obj;
}

export async function csvToJsonStream(inputPath, outputPath) {
  let headers = null;
  let isFirst = true;
  let buffer = "";

  const transform = new Transform({
    transform(chunk, _enc, callback) {
      buffer += chunk.toString();

      const lines = buffer.split("\n");
      buffer = lines.pop();

      for (const line of lines) {
        if (!line.trim()) continue;

        if (!headers) {
          headers = line.trimEnd().split(",");
          continue;
        }

        const json = JSON.stringify(buildObject(headers, line.trimEnd()));
        this.push(isFirst ? "[\n" + json : ",\n" + json);
        isFirst = false;
      }

      callback();
    },

    flush(callback) {
      if (buffer.trim() && headers) {
        const json = JSON.stringify(buildObject(headers, buffer.trimEnd()));
        this.push(isFirst ? "[\n" + json : ",\n" + json);
        isFirst = false;
      }

      this.push(isFirst ? "[]" : "\n]");
      callback();
    },
  });

  try {
    await pipeline(
      fs.createReadStream(inputPath),
      transform,
      fs.createWriteStream(outputPath),
    );
  } catch {
    throw new Error(ERRORS.OPERATION_FAILED);
  }
}

function* generateLines(headers, data) {
  yield headers.join(",") + "\n";
  for (const row of data) {
    yield headers.map((h) => String(row[h] ?? "")).join(",") + "\n";
  }
}

export async function jsonToCsvStream(inputPath, outputPath) {
  let data;

  try {
    const content = await fsp.readFile(inputPath, "utf8");
    data = JSON.parse(content);
  } catch {
    throw new Error(ERRORS.OPERATION_FAILED);
  }

  if (!Array.isArray(data)) {
    throw new Error(ERRORS.OPERATION_FAILED);
  }

  if (data.length === 0) {
    try {
      await fsp.writeFile(outputPath, "");
    } catch {
      throw new Error(ERRORS.OPERATION_FAILED);
    }
    return;
  }

  const headers = Object.keys(data[0]);

  try {
    await pipeline(
      Readable.from(generateLines(headers, data)),
      fs.createWriteStream(outputPath),
    );
  } catch {
    throw new Error(ERRORS.OPERATION_FAILED);
  }
}
