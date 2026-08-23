import { useVFSStore } from "../../vfsStore.js";

export default {
  name: "mv",
  description: "Move (rename) files and directories.",
  execute: (args) => {
    if (args.length < 2) {
      return `mv: missing file operand. Usage: mv <source> <destination>`;
    }
    const src = args[0];
    const dest = args[1];
    try {
      useVFSStore.getState().moveItem(src, dest);
      return "";
    } catch (error) {
      return `mv: ${error.message}`;
    }
  },
};
