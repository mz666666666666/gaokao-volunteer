import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

function randPwd(n = 10) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  let s = "";
  for (let i = 0; i < n; i += 1) {
    s += chars[Math.floor(Math.random() * chars.length)];
  }
  return s;
}

const accounts = Array.from({ length: 100 }, (_, i) => ({
  username: `gk${String(i + 1).padStart(3, "0")}`,
  password: randPwd(10),
}));

const ts = `/** Auto-generated demo accounts for login. Do not use plaintext passwords in production. */
export type DemoAccount = { username: string; password: string };

export const demoAccounts: DemoAccount[] = ${JSON.stringify(accounts, null, 2)};

export function verifyAccount(username: string, password: string): boolean {
  const u = username.trim();
  return demoAccounts.some((a) => a.username === u && a.password === password);
}
`;

fs.mkdirSync(path.join(root, "src", "data"), { recursive: true });
fs.writeFileSync(path.join(root, "src", "data", "demoAccounts.ts"), ts);

const sqlLines = [
  "-- Import into TencentDB MySQL / MariaDB",
  "CREATE TABLE IF NOT EXISTS users (",
  "  id INT AUTO_INCREMENT PRIMARY KEY,",
  "  username VARCHAR(64) NOT NULL UNIQUE,",
  "  password VARCHAR(128) NOT NULL,",
  "  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP",
  ") ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;",
  "",
  "TRUNCATE TABLE users;",
  "",
  ...accounts.map(
    (a) =>
      `INSERT INTO users (username, password) VALUES ('${a.username}', '${a.password}');`,
  ),
  "",
];
fs.writeFileSync(path.join(root, "scripts", "seed-users.sql"), sqlLines.join("\n"));

const csv =
  "username,password\n" +
  accounts.map((a) => `${a.username},${a.password}`).join("\n") +
  "\n";
fs.writeFileSync(path.join(root, "scripts", "seed-users.csv"), csv);

console.log(`generated ${accounts.length} accounts`);
console.log("sample:", accounts[0], accounts[99]);
