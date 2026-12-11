import { spawn } from "node:child_process";

const maxAttempts = 4;
const configuredBaseDelay = Number(process.env.PRISMA_MIGRATE_RETRY_BASE_MS ?? 5000);
const baseDelayMs =
  Number.isFinite(configuredBaseDelay) && configuredBaseDelay >= 1
    ? configuredBaseDelay
    : 5000;

function wait(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

function runMigration() {
  return new Promise((resolve, reject) => {
    const child = spawn("prisma", ["migrate", "deploy"], {
      stdio: ["inherit", "pipe", "pipe"],
      env: process.env,
    });
    let output = "";

    child.stdout.on("data", (chunk) => {
      const value = chunk.toString();
      output += value;
      process.stdout.write(value);
    });
    child.stderr.on("data", (chunk) => {
      const value = chunk.toString();
      output += value;
      process.stderr.write(value);
    });
    child.once("error", reject);
    child.once("close", (code) => resolve({ code: code ?? 1, output }));
  });
}

for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
  const result = await runMigration();

  if (result.code === 0) process.exit(0);

  const isAdvisoryLockTimeout =
    result.output.includes("P1002") ||
    result.output.toLowerCase().includes("timed out trying to acquire a postgres advisory lock");

  if (!isAdvisoryLockTimeout || attempt === maxAttempts) {
    process.exit(result.code);
  }

  const delayMs = attempt * baseDelayMs;
  console.warn(
    `Prisma migration lock is busy; retrying in ${delayMs}ms (attempt ${attempt + 1}/${maxAttempts}).`,
  );
  await wait(delayMs);
}

process.exit(1);
