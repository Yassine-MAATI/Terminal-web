import { useVFSStore } from "../../vfsStore.js";

export default {
  name: "mkdir",
  description: "Create directories.",
  execute: (args) => {
    if (args.length === 0) {
      return "mkdir: missing operand";
    }
    const errors = [];
    for (const path of args) {
      try {
        useVFSStore.getState().createDirectory(path);
      } catch (error) {
        errors.push(`mkdir: ${error.message}`);
      }
    }
    return errors.join("\n");
  },
};
