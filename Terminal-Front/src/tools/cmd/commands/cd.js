import { useVFSStore } from "../../vfsStore.js";

export default {
  name: "cd",
  description: "Change the current working directory.",
  execute: (args) => {
    const targetPath = args[0] || "/home/user";
    try {
      useVFSStore.getState().changeDirectory(targetPath);
      return "";
    } catch (error) {
      return `cd: ${error.message}`;
    }
  },
};
