import { parseArgs } from "../utils/argParser.js";

const commands = {};

export function registerCommand(name, handler) {
  commands[name] = handler;
}

export async function runCommand(input) {
  try {
    const [command, ...args] = input.split(" ");

    const handler = commands[command];

    if (!handler) {
      console.log("Invalid input");
      return false;
    }

    await handler(parseArgs(args));
    return true;
  } catch (e) {
    if (e.message === "INVALID_INPUT") console.log("Invalid input");
    else console.log("Operation failed");
  }
}
