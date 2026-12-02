const { copyFileSync, mkdirSync } = require("node:fs");
const { dirname, resolve } = require("node:path");

const files = ["script.js"];

for (const file of files) {
  const destination = resolve("dist", file);
  mkdirSync(dirname(destination), { recursive: true });
  copyFileSync(resolve(file), destination);
  console.log(`Скопирован автономный скрипт: ${file}`);
}
