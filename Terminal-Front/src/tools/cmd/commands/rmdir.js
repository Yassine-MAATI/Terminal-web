import { useVFSStore } from "../../vfsStore.js";

export default {
  name: "rmdir",
  description: "Remove empty directories.",
  execute: (args) => {
    if (args.length === 0) {
      return "rmdir: missing operand";
    }
    const errors = [];
    for (const path of args) {
      try {
        useVFSStore.getState().removeDirectory(path);
      } catch (error) {
        errors.push(`rmdir: ${error.message}`);
      }
    }
    return errors.join("\n");
  },
};
