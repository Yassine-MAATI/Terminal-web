import { useVFSStore } from "../../vfsStore.js";
import { resolvePath } from "../../pathUtils.js";

export default {
  name: "touch",
  description: "Change file timestamps or create empty files.",
  execute: (args) => {
    if (args.length === 0) {
      return "touch: missing file operand";
    }
    const errors = [];
    const { currentDir, files } = useVFSStore.getState();
    for (const path of args) {
      try {
        const resolved = resolvePath(currentDir, path);
        const existing = files[resolved];
        if (existing && existing.type === "dir") {
          // If it is a directory, touch normally updates its timestamp.
          // Since our VFS store doesn't have an updateTimestamp for directories, we skip it without error.
          continue;
        }
        // If the file exists, we preserve its content and update its timestamp. Otherwise, create it empty.
        const content = existing ? existing.content : "";
        useVFSStore.getState().createFile(path, content);
      } catch (error) {
        errors.push(`touch: ${error.message}`);
      }
    }
    return errors.join("\n");
  },
};
