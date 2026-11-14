import { randomBytes, scryptSync } from "node:crypto";
import { readFileSync } from "node:fs";

const password = readFileSync(0, "utf8").replace(/\r?\n$/, "");
if (password.length < 16 || password.length > 256) {
  console.error("Informe uma senha forte, de 16 a 256 caracteres, pela entrada padrão.");
  process.exit(1);
}
const salt = randomBytes(16);
console.log(`DIVULTECH_ADMIN_PASSWORD_HASH=${salt.toString("hex")}:${scryptSync(password, salt, 64).toString("hex")}`);
console.log(`DIVULTECH_ADMIN_SESSION_KEY=${randomBytes(32).toString("base64url")}`);
