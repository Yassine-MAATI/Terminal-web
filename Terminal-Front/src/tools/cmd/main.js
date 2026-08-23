import { commands } from './commands/index.js';
import { useVFSStore } from '../vfsStore.js';
import { resolvePath } from '../pathUtils.js';

export function handleTerminalInput(rawInput, terminalContext) {
  const trimmedInput = rawInput.trim();
  if (!trimmedInput) return;

  // Detect output redirection: >> (append) or > (write)
  let cmdStr = trimmedInput;
  let redirectType = null; // 'write' or 'append'
  let redirectFile = null;

  const doubleRedirectIndex = trimmedInput.lastIndexOf('>>');
  const singleRedirectIndex = trimmedInput.lastIndexOf('>');

  if (doubleRedirectIndex !== -1 && doubleRedirectIndex > singleRedirectIndex) {
    redirectType = 'append';
    redirectFile = trimmedInput.substring(doubleRedirectIndex + 2).trim();
    cmdStr = trimmedInput.substring(0, doubleRedirectIndex).trim();
  } else if (singleRedirectIndex !== -1) {
    redirectType = 'write';
    redirectFile = trimmedInput.substring(singleRedirectIndex + 1).trim();
    cmdStr = trimmedInput.substring(0, singleRedirectIndex).trim();
  }

  if (!cmdStr) {
    terminalContext.printLine("bash: syntax error near unexpected token 'redirect'");
    return;
  }

  const [commandName, ...cmdArgs] = cmdStr.split(/\s+/);
  const command = commands[commandName.toLowerCase()];

  if (command) {
    try {
      const output = command.execute(cmdArgs, terminalContext);

      if (redirectType) {
        if (!redirectFile) {
          terminalContext.printLine("bash: syntax error near unexpected token 'newline'");
          return;
        }

        const { currentDir, files, createFile } = useVFSStore.getState();
        const resolved = resolvePath(currentDir, redirectFile);
        const existing = files[resolved];

        if (existing && existing.type === 'dir') {
          terminalContext.printLine(`bash: ${redirectFile}: Is a directory`);
          return;
        }

        if (redirectType === 'write') {
          // Overwrite/Create
          createFile(redirectFile, output || "");
        } else {
          // Append
          const existingContent = (existing && existing.type === 'file') ? existing.content : '';
          const joinChar = (existingContent && !existingContent.endsWith('\n')) ? '\n' : '';
          const newContent = existingContent + joinChar + (output || "");
          createFile(redirectFile, newContent);
        }
      } else {
        // Normal printing
        if (output) {
          terminalContext.printLine(output);
        }
      }
    } catch (error) {
      terminalContext.printLine(`Error executing ${commandName}: ${error.message}`);
    }
  } else {
    terminalContext.printLine(`bash: command not found: ${commandName}`);
  }
}
