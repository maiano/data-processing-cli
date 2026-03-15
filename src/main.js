import { state } from "./core/state.js";
import { run } from "./core/repl.js";
import { registerCommand } from "./core/router.js";

import { up } from "./navigation/up.js";
import { cd } from "./navigation/cd.js";
import { ls } from "./navigation/ls.js";

import { count } from "./commands/count.js";
import { hash } from "./commands/hash.js";
import { hashCompare } from "./commands/hashCompare.js";
import { csvToJson } from "./commands/csvToJson.js";
import { jsonToCsv } from "./commands/jsonToCsv.js";

console.log("Welcome to Data Processing CLI!");
console.log(`You are currently in ${state.cwd}`);

registerCommand("up", up);
registerCommand("cd", cd);
registerCommand("ls", ls);

registerCommand("count", count);
registerCommand("hash", hash);
registerCommand("hash-compare", hashCompare);
registerCommand("csv-to-json", csvToJson);
registerCommand("json-to-csv", jsonToCsv);

run();
