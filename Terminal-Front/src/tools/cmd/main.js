import { commands } from './commands/index.js';

export function handleTerminalInput(rawInput, terminalContext) {
  const trimmedInput = rawInput.trim();
  if (!trimmedInput) return;

  const [commandName, ...args] = trimmedInput.split(/\s+/);

  const command = commands[commandName.toLowerCase()];

  if (command) {
    try {
      const output = command.execute(args, terminalContext);
      if (output) {
        terminalContext.printLine(output);
      }
    } catch (error) {
      terminalContext.printLine(`Error executing ${commandName}: ${error.message}`);
    }
  } else {
    terminalContext.printLine(`bash: command not found: ${commandName}`);
  }
}
