import { useVFSStore } from "../../vfsStore.js";

export default {
  name: "cp",
  description: "Copy files and directories.",
  execute: (args) => {
    if (args.length < 2) {
      return `cp: missing file operand. Usage: cp <source> <destination>`;
    }
    const src = args[0];
    const dest = args[1];
    try {
      useVFSStore.getState().copyItem(src, dest);
      return "";
    } catch (error) {
      return `cp: ${error.message}`;
    }
  },
};
