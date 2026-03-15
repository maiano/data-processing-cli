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
      return;
    }

    await handler(args);
  } catch {
    console.log("Operation failed");
  }
}
