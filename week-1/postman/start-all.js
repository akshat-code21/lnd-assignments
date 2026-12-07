// Starts all six Week 1 servers (ports 3001-3006) for Postman testing. Ctrl+C stops them all.
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const week1 = fileURLToPath(new URL("..", import.meta.url));
const apps = ["01-customer-support", "02-interview-evaluator", "03-career-research",
  "04-university-helpdesk", "05-expense-assistant", "06-shopping-advisor"];

const children = apps.map((app) => {
  const child = spawn(process.execPath, ["src/server.js"], { cwd: `${week1}/${app}`, stdio: ["ignore", "pipe", "pipe"] });
  const prefix = (line) => line && console.log(`[${app.slice(0, 2)}] ${line}`);
  child.stdout.on("data", (d) => String(d).split("\n").forEach(prefix));
  child.stderr.on("data", (d) => String(d).split("\n").forEach(prefix));
  return child;
});

const stop = () => { children.forEach((c) => c.kill()); process.exit(0); };
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
