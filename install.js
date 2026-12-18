const fs = require("fs");
const path = require("path");

console.log("hello world");

// INIT_CWD = pasta onde o usuário rodou "npm install".
// Sem ela, o cwd seria node_modules/test-npm (a pasta do próprio pacote).
const target = process.env.INIT_CWD || process.cwd();
const src = path.join(__dirname, "test.txt");
const dest = path.join(target, "test.txt");

try {
  fs.copyFileSync(src, dest);
  console.log("test.txt copiado para: " + dest);
} catch (err) {
  console.error("não foi possível copiar test.txt: " + err.message);
}
