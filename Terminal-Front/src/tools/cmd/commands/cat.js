import { useVFSStore } from "../../vfsStore.js";
import { resolvePath } from "../../pathUtils.js";

export default {
  name: "cat",
  description: "Concatenate and display file content.",
  execute: (args) => {
    if (args.length === 0) {
      return "cat: missing file operand";
    }
    const { currentDir, files } = useVFSStore.getState();
    const results = [];
    for (const arg of args) {
      const resolved = resolvePath(currentDir, arg);
      const fileNode = files[resolved];
      if (!fileNode) {
        results.push(`cat: ${arg}: No such file or directory`);
      } else if (fileNode.type === "dir") {
        results.push(`cat: ${arg}: Is a directory`);
      } else {
        results.push(fileNode.content ?? "");
      }
    }
    return results.join("\n");
  },
};
