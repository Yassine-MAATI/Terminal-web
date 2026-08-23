/**
 * Resolves an input path (which can be absolute or relative) against the current working directory.
 * Standardizes paths and handles '.', '..', and duplicate slashes.
 * 
 * @param {string} currentDir - The current directory absolute path (e.g. '/home/user').
 * @param {string} inputPath - The target path input (e.g. '../sibling', '/absolute/path').
 * @returns {string} The normalized absolute path.
 */
export function resolvePath(currentDir, inputPath) {
  if (!inputPath || inputPath.trim() === "") {
    return currentDir;
  }

  const trimmedInput = inputPath.trim();

  // If input is absolute, use it directly. Otherwise, resolve relative to currentDir.
  const base = trimmedInput.startsWith("/")
    ? trimmedInput
    : `${currentDir === "/" ? "" : currentDir}/${trimmedInput}`;

  const segments = base.split("/");
  const stack = [];

  for (const segment of segments) {
    if (segment === "" || segment === ".") {
      continue;
    }
    if (segment === "..") {
      stack.pop();
    } else {
      stack.push(segment);
    }
  }

  return "/" + stack.join("/");
}

/**
 * Splits an absolute path into its parent directory absolute path and the base name.
 * 
 * @param {string} absolutePath - The normalized absolute path.
 * @returns {{ parent: string, base: string }} The parent directory and base name.
 */
export function splitPath(absolutePath) {
  if (absolutePath === "/") {
    return { parent: "/", base: "" };
  }

  const lastSlashIndex = absolutePath.lastIndexOf("/");
  const parent = lastSlashIndex === 0 ? "/" : absolutePath.slice(0, lastSlashIndex);
  const base = absolutePath.slice(lastSlashIndex + 1);

  return { parent, base };
}
