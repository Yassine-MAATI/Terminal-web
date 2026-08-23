import { useVFSStore } from "../../vfsStore.js";

export default {
  name: "ls",
  description: "List directory contents.",
  execute: (args) => {
    const paths = args.filter((arg) => !arg.startsWith("-"));
    try {
      if (paths.length <= 1) {
        const path = paths[0] || "";
        const items = useVFSStore.getState().listDirectory(path);
        return items
          .map((item) => (item.type === "dir" ? `${item.name}/` : item.name))
          .join("  ");
      } else {
        const results = [];
        for (const path of paths) {
          try {
            const items = useVFSStore.getState().listDirectory(path);
            const content = items
              .map((item) => (item.type === "dir" ? `${item.name}/` : item.name))
              .join("  ");
            results.push(`${path}:\n${content}`);
          } catch (error) {
            results.push(`ls: cannot access '${path}': ${error.message}`);
          }
        }
        return results.join("\n\n");
      }
    } catch (error) {
      return `ls: ${error.message}`;
    }
  },
};
