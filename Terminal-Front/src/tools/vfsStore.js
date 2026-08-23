import { create } from "zustand";
import { persist } from "zustand/middleware";
import { resolvePath, splitPath } from "./pathUtils.js";

const INITIAL_FILES = {
  "/": { type: "dir", name: "/" },
  "/home": { type: "dir", name: "home" },
  "/home/user": { type: "dir", name: "user" },
  "/home/user/welcome.txt": {
    type: "file",
    name: "welcome.txt",
    content: "Welcome to your Kitty-inspired terminal!\nType `help` to see the list of available commands.",
  },
};

export const useVFSStore = create(
  persist(
    (set, get) => ({
      currentDir: "/",
      files: INITIAL_FILES,

      // Change working directory
      changeDirectory: (inputPath) => {
        const { currentDir, files } = get();
        const resolved = resolvePath(currentDir, inputPath);
        const target = files[resolved];

        if (!target) {
          throw new Error(`no such file or directory: ${inputPath}`);
        }
        if (target.type !== "dir") {
          throw new Error(`not a directory: ${inputPath}`);
        }

        set({ currentDir: resolved });
        return resolved;
      },

      // List directory contents
      listDirectory: (inputPath) => {
        const { currentDir, files } = get();
        const targetPath = inputPath ? resolvePath(currentDir, inputPath) : currentDir;
        const target = files[targetPath];

        if (!target) {
          throw new Error(`no such file or directory: ${inputPath || ""}`);
        }
        if (target.type !== "dir") {
          return [target];
        }

        const prefix = targetPath === "/" ? "/" : `${targetPath}/`;
        const children = [];

        for (const [filePath, fileObj] of Object.entries(files)) {
          if (filePath === targetPath) continue;

          if (filePath.startsWith(prefix)) {
            const relativePart = filePath.slice(prefix.length);
            if (!relativePart.includes("/")) {
              children.push({
                path: filePath,
                ...fileObj,
              });
            }
          }
        }

        return children.sort((a, b) => a.name.localeCompare(b.name));
      },

      // Create a directory
      createDirectory: (inputPath) => {
        const { currentDir, files } = get();
        const resolved = resolvePath(currentDir, inputPath);

        if (files[resolved]) {
          throw new Error(`cannot create directory '${inputPath}': File exists`);
        }

        const { parent, base } = splitPath(resolved);
        const parentNode = files[parent];

        if (!parentNode) {
          throw new Error(`cannot create directory '${inputPath}': No such file or directory`);
        }
        if (parentNode.type !== "dir") {
          throw new Error(`cannot create directory '${inputPath}': Not a directory`);
        }

        set((state) => ({
          files: {
            ...state.files,
            [resolved]: {
              type: "dir",
              name: base,
              createdAt: Date.now(),
            },
          },
        }));
      },

      // Remove an empty directory
      removeDirectory: (inputPath) => {
        const { currentDir, files } = get();
        const resolved = resolvePath(currentDir, inputPath);

        if (resolved === "/") {
          throw new Error(`cannot remove '/': Permission denied`);
        }

        const target = files[resolved];
        if (!target) {
          throw new Error(`failed to remove '${inputPath}': No such file or directory`);
        }
        if (target.type !== "dir") {
          throw new Error(`failed to remove '${inputPath}': Not a directory`);
        }

        // Check if empty
        const prefix = `${resolved}/`;
        const hasChildren = Object.keys(files).some((key) => key.startsWith(prefix));
        if (hasChildren) {
          throw new Error(`failed to remove '${inputPath}': Directory not empty`);
        }

        set((state) => {
          const newFiles = { ...state.files };
          delete newFiles[resolved];
          return { files: newFiles };
        });
      },

      // Create or update a file
      createFile: (inputPath, content = "") => {
        const { currentDir, files } = get();
        const resolved = resolvePath(currentDir, inputPath);
        const { parent, base } = splitPath(resolved);
        const parentNode = files[parent];

        if (!parentNode) {
          throw new Error(`cannot create file '${inputPath}': Parent directory does not exist`);
        }
        if (parentNode.type !== "dir") {
          throw new Error(`cannot create file '${inputPath}': Parent is not a directory`);
        }

        const existing = files[resolved];
        if (existing && existing.type === "dir") {
          throw new Error(`cannot create file '${inputPath}': Is a directory`);
        }

        set((state) => ({
          files: {
            ...state.files,
            [resolved]: {
              type: "file",
              name: base,
              content,
              updatedAt: Date.now(),
            },
          },
        }));
      },

      // Copy a file or folder recursively
      copyItem: (srcInputPath, destInputPath) => {
        const { currentDir, files } = get();
        const srcResolved = resolvePath(currentDir, srcInputPath);
        let destResolved = resolvePath(currentDir, destInputPath);

        const srcNode = files[srcResolved];
        if (!srcNode) {
          throw new Error(`cannot stat '${srcInputPath}': No such file or directory`);
        }

        const destNode = files[destResolved];
        if (destNode && destNode.type === "dir") {
          const { base } = splitPath(srcResolved);
          destResolved = resolvePath(destResolved, base);
        }

        const { parent } = splitPath(destResolved);
        const parentNode = files[parent];
        if (!parentNode || parentNode.type !== "dir") {
          throw new Error(`cannot create regular file '${destInputPath}': No such file or directory`);
        }

        set((state) => {
          const newFiles = { ...state.files };

          if (srcNode.type === "file") {
            newFiles[destResolved] = {
              type: "file",
              name: splitPath(destResolved).base,
              content: srcNode.content,
              updatedAt: Date.now(),
            };
          } else {
            // Recursive copy
            newFiles[destResolved] = {
              type: "dir",
              name: splitPath(destResolved).base,
              createdAt: Date.now(),
            };

            const srcPrefix = `${srcResolved}/`;
            for (const [key, val] of Object.entries(state.files)) {
              if (key.startsWith(srcPrefix)) {
                const subPath = key.slice(srcPrefix.length);
                const newKey = `${destResolved}/${subPath}`;
                newFiles[newKey] = {
                  ...val,
                  name: splitPath(newKey).base,
                };
              }
            }
          }

          return { files: newFiles };
        });
      },

      // Move a file or folder recursively
      moveItem: (srcInputPath, destInputPath) => {
        const { currentDir, files } = get();
        const srcResolved = resolvePath(currentDir, srcInputPath);
        let destResolved = resolvePath(currentDir, destInputPath);

        if (srcResolved === "/") {
          throw new Error(`cannot move root directory`);
        }

        const srcNode = files[srcResolved];
        if (!srcNode) {
          throw new Error(`cannot stat '${srcInputPath}': No such file or directory`);
        }

        const destNode = files[destResolved];
        if (destNode && destNode.type === "dir") {
          const { base } = splitPath(srcResolved);
          destResolved = resolvePath(destResolved, base);
        }

        const { parent } = splitPath(destResolved);
        const parentNode = files[parent];
        if (!parentNode || parentNode.type !== "dir") {
          throw new Error(`cannot move to '${destInputPath}': No such file or directory`);
        }

        set((state) => {
          const newFiles = { ...state.files };

          if (srcNode.type === "file") {
            newFiles[destResolved] = {
              type: "file",
              name: splitPath(destResolved).base,
              content: srcNode.content,
              updatedAt: Date.now(),
            };
            delete newFiles[srcResolved];
          } else {
            // Recursive move
            newFiles[destResolved] = {
              type: "dir",
              name: splitPath(destResolved).base,
              createdAt: Date.now(),
            };

            const srcPrefix = `${srcResolved}/`;
            for (const [key, val] of Object.entries(state.files)) {
              if (key.startsWith(srcPrefix)) {
                const subPath = key.slice(srcPrefix.length);
                const newKey = `${destResolved}/${subPath}`;
                newFiles[newKey] = {
                  ...val,
                  name: splitPath(newKey).base,
                };
                delete newFiles[key];
              }
            }
            delete newFiles[srcResolved];
          }

          return { files: newFiles };
        });
      },
    }),
    {
      name: "vfs-storage",
    }
  )
);
