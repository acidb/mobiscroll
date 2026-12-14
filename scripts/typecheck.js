/* eslint-disable no-console */
// Type-checks the sources of each framework with its own tsconfig (src/<fw>/tsconfig.json), without emitting.
// The core classes import Directive from @angular/core, and the root has no Angular: Angular resolves
// @angular/* from the vendor toolchain, like packages/angular/tsconfig.json, the others resolve
// @angular/core to their own base, which exports an empty Directive (the build removes the decorator).
// src/ is synced from the commercial repo, so the tsconfig with these paths goes in dist/typecheck.
const execSync = require("child_process").execSync;
const fs = require("fs");
const path = require("path");
const fse = require("fs-extra");

if (!fs.existsSync("vendor/node_modules")) {
  console.info("Installing vendor Angular 13 toolchain...");
  execSync("npm install", { cwd: path.resolve("vendor"), stdio: "inherit" });
}

const tsc = path.normalize("node_modules/.bin/tsc");
let failed = 0;

["react", "vue", "javascript", "jquery", "angular"].forEach((fw) => {
  const base = path.resolve("src/" + fw + "/tsconfig.json");
  const config = "dist/typecheck/tsconfig." + fw + ".json";
  const paths = fse.readJsonSync(base).compilerOptions.paths;
  // Relative to the baseUrl of the extended tsconfig
  const angular =
    fw === "angular"
      ? { "@angular/*": ["../../vendor/node_modules/@angular/*"] }
      : { "@angular/core": [paths["@framework/*"][0].replace("*", "base")] };
  fse.outputJsonSync(config, {
    extends: base,
    compilerOptions: { paths: Object.assign({}, paths, angular) },
    include: [path.dirname(base)],
  });
  try {
    execSync(tsc + " --noEmit -p " + config, { stdio: "inherit" });
    console.info("✔ " + fw);
  } catch (e) {
    failed++;
    console.error("✘ " + fw);
  }
});

process.exitCode = failed ? 1 : 0;
