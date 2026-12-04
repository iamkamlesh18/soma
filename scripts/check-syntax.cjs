/* Syntax-check browser behavior modules included in the React site. */
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const root = path.join(__dirname, "..");
const directory = path.join(root, "assets", "js");
let failures = 0;

for (const file of fs
  .readdirSync(directory)
  .filter((name) => name.endsWith(".js"))) {
  const result = spawnSync(
    process.execPath,
    ["--check", path.join(directory, file)],
    { stdio: "inherit" },
  );
  if (result.status !== 0) failures += 1;
}

if (failures) process.exitCode = 1;
else console.log("Browser behavior module syntax is valid.");
