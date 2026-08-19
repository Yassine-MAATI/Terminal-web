import { commands } from './index.js';

export default {
  name: 'help',
  description: 'Show the list of available commands.',
  execute: (args, terminalContext) => {
    const list = Object.values(commands)
      .map(cmd => `  ${cmd.name.padEnd(8)} - ${cmd.description || ''}`)
      .join('\n');
    return `Available commands:\n${list}`;
  }
};
