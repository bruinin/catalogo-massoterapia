// Gera o hash da senha da área restrita (/admin) para colar no .env.
// Uso: npm run hash-senha -- "minha-senha-forte"
import { hashPassword } from "../src/security.js";

const senha = process.argv[2];
if (!senha || senha.length < 10) {
  console.error('Uso: npm run hash-senha -- "uma-senha-forte-com-10+-caracteres"');
  process.exit(1);
}
console.log("Cole esta linha no seu .env (não compartilhe):");
console.log(`ADMIN_PASSWORD_HASH=${hashPassword(senha)}`);
