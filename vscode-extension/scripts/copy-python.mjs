import { mkdir, copyFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const extensionDirectory = resolve(scriptDirectory, "..");
const repositoryDirectory = resolve(extensionDirectory, "..");
const pythonDirectory = join(extensionDirectory, "python");

await mkdir(pythonDirectory, { recursive: true });
for (const fileName of [
  "scope_application.py",
  "scope_service.py",
  "scope_bridge.py",
]) {
  await copyFile(
    join(repositoryDirectory, fileName),
    join(pythonDirectory, fileName),
  );
}
console.log("Copied the shared Python scope layers into the Extension resources.");
