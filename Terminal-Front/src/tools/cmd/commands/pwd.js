import { useVFSStore } from "../../vfsStore.js";

export default {
  name: "pwd",
  description: "Print working directory.",
  execute: () => {
    return useVFSStore.getState().currentDir;
  },
};
