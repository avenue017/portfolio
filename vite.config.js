import { readdir, unlink } from "node:fs/promises";
import path from "node:path";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { portfolio, categories } from "./src/data.js";
const references = portfolio.references
  .filter(
    (r) =>
      r.permission === true &&
      [r.name, r.designation, r.organisation, r.association].every(
        (value) => typeof value === "string" && value.trim(),
      ),
  )
  .map(({ name, designation, organisation, association }) => ({
    name,
    designation,
    organisation,
    association,
  }));
export default defineConfig({
  base: "./",
  plugins: [
    tailwindcss(),
    {
      name: "configured-cv-files",
      apply: "build",
      async writeBundle({ dir }) {
        const folder = path.resolve(dir, "assets/cv");
        const active = new Set(
          portfolio.documents
            .filter((doc) => doc.file)
            .map((doc) => path.resolve(dir, doc.file)),
        );
        for (const entry of await readdir(folder, {
          withFileTypes: true,
          recursive: true,
        }).catch((error) => {
          if (error.code === "ENOENT") return [];
          throw error;
        })) {
          const file = path.join(entry.parentPath, entry.name);
          if (entry.isFile() && !active.has(file)) await unlink(file);
        }
      },
    },
  ],
  define: {
    __PUBLIC_PORTFOLIO__: JSON.stringify({ ...portfolio, references }),
    __STUDY_CATEGORIES__: JSON.stringify(categories),
  },
});
