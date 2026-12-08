import { cp, mkdir, rm } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const extensionDirectory = resolve(scriptDirectory, "..");
const repositoryDirectory = resolve(extensionDirectory, "..");
const pythonDirectory = join(extensionDirectory, "python");
const buildDirectory = join(repositoryDirectory, "build", "pyinstaller");
const bridgeName = "dsox1102g-scope-bridge";
const pythonPath =
  process.env.DSOX_PYTHON ??
  join(repositoryDirectory, ".venv", "Scripts", "python.exe");

if (process.platform !== "win32" || process.arch !== "x64") {
  throw new Error("The packaged VISA bridge currently supports Windows x64 only.");
}

const pythonProbe = spawnSync(
  pythonPath,
  ["-c", "import struct; print(struct.calcsize('P') * 8)"],
  { encoding: "utf8", windowsHide: true },
);
if (pythonProbe.error) {
  throw pythonProbe.error;
}
if (pythonProbe.status !== 0 || pythonProbe.stdout.trim() !== "64") {
  throw new Error(
    `DSOX_PYTHON must point to a working 64-bit Python interpreter: ${pythonPath}`,
  );
}

const distributionDirectory = join(buildDirectory, "dist");
const buildResult = spawnSync(
  pythonPath,
  [
    "-m",
    "PyInstaller",
    "--clean",
    "--noconfirm",
    "--onedir",
    "--console",
    "--name",
    bridgeName,
    "--distpath",
    distributionDirectory,
    "--workpath",
    join(buildDirectory, "work"),
    "--specpath",
    join(buildDirectory, "spec"),
    join(pythonDirectory, "scope_bridge.py"),
  ],
  { cwd: pythonDirectory, stdio: "inherit", windowsHide: true },
);
if (buildResult.error) {
  throw buildResult.error;
}
if (buildResult.status !== 0) {
  process.exit(buildResult.status ?? 1);
}

const sourceBundle = join(distributionDirectory, bridgeName);
const targetBundle = join(
  extensionDirectory,
  "bin",
  "win32-x64",
  bridgeName,
);
await mkdir(dirname(targetBundle), { recursive: true });
await rm(targetBundle, { recursive: true, force: true });
await cp(sourceBundle, targetBundle, { recursive: true });
console.log(`Staged the Windows x64 bridge at ${targetBundle}`);
