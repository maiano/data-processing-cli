import readline from "readline";
import { runCommand } from "./router.js";
import { state } from "./state.js";

export function run() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "> ",
  });

  rl.prompt();

  rl.on("line", async (line) => {
    const input = line.trim();

    if (input === ".exit") {
      exit(rl);
      return;
    }

    const success = await runCommand(input);
    if (success) console.log(`You are currently in ${state.cwd}`);
    rl.prompt();
  });

  rl.on("SIGINT", () => exit(rl));
}

function exit(rl) {
  console.log("Thank you for using Data Processing CLI!");
  rl.close();
  process.exit(0);
}
