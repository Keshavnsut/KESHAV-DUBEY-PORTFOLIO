import { cp, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = join(root, "dist");
// Replace only the generated asset directory. Source files remain untouched.
await rm(join(root, "_astro"), { recursive: true, force: true });
for (const file of ["index.html", "favicon.svg", "_astro"]) {
  await cp(join(dist, file), join(root, file), { recursive: true });
}
console.log("GitHub Pages files updated in the repository root.");
