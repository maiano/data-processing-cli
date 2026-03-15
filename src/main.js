import { state } from "./core/state.js";
import { run } from "./core/repl.js";

console.log("Welcome to Data Processing CLI!");
console.log(`You are currently in ${state.cwd}`);

run();
