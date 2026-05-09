import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const roots = ["src"];
const extensions = new Set([".html", ".js", ".jsx", ".ts", ".tsx"]);

const replacements = new Map([
  ["rounded-[0px]", "rounded-none"],
  ["rounded-[2px]", "rounded-sm"],
  ["rounded-[4px]", "rounded"],
  ["rounded-[6px]", "rounded-md"],
  ["rounded-[8px]", "rounded-lg"],
  ["rounded-[12px]", "rounded-xl"],
  ["rounded-[16px]", "rounded-2xl"],
  ["rounded-[24px]", "rounded-3xl"],
  ["rounded-[9999px]", "rounded-full"],
  ["aspect-[4/3]", "aspect-4/3"],
  ["aspect-[3/4]", "aspect-3/4"],
  ["aspect-[16/9]", "aspect-16/9"],
  ["aspect-[9/16]", "aspect-9/16"],
  ["break-word", "wrap-break-word"],
  ["break-all", "wrap-break-all"],
  ["max-w-[300px]", "max-w-75"],
  ["max-w-[310px]", "max-w-75.5"],
  ["max-w-[320px]", "max-w-80"],
  ["h-[44px]", "h-11"],
]);

const getExtension = (filePath) => {
  const match = filePath.match(/\.[^.]+$/);
  return match?.[0] ?? "";
};

const collectFiles = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const path = join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await collectFiles(path)));
      continue;
    }

    if (extensions.has(getExtension(entry.name))) {
      files.push(path);
    }
  }

  return files;
};

let changedFiles = 0;
let changedClasses = 0;

for (const root of roots) {
  const files = await collectFiles(root);

  for (const file of files) {
    const original = await readFile(file, "utf8");
    let updated = original;

    for (const [arbitraryClass, tokenClass] of replacements) {
      const matches = updated.matchAll(
        new RegExp(
          arbitraryClass.replaceAll("[", "\\[").replaceAll("]", "\\]"),
          "g",
        ),
      );
      const count = Array.from(matches).length;

      if (count > 0) {
        changedClasses += count;
        updated = updated.replaceAll(arbitraryClass, tokenClass);
      }
    }

    if (updated !== original) {
      changedFiles += 1;
      await writeFile(file, updated);
      console.log(`fixed ${file}`);
    }
  }
}

console.log(
  `tailwind:fix changed ${changedClasses} classes in ${changedFiles} files`,
);
