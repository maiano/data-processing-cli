import { state } from "./core/state.js";
import { run } from "./core/repl.js";
import { registerCommand } from "./core/router.js";

import { up } from "./navigation/up.js";
import { cd } from "./navigation/cd.js";
import { ls } from "./navigation/ls.js";

console.log("Welcome to Data Processing CLI!");
console.log(`You are currently in ${state.cwd}`);

registerCommand("up", up);
registerCommand("cd", cd);
registerCommand("ls", ls);

run();
