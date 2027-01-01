import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");
const source = await readFile(
  new URL("../lib/prisma-connection-string.ts", import.meta.url),
  "utf8",
);
const { outputText } = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
});
const moduleUrl = `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`;
const { resolvePrismaConnectionString } = await import(moduleUrl);

assert.equal(
  resolvePrismaConnectionString({
    DATABASE_URL: "postgresql://local/db?sslmode=require",
    POSTGRES_PRISMA_URL: "postgresql://neon/pooled",
  }),
  "postgresql://local/db?sslmode=verify-full",
);
assert.equal(
  resolvePrismaConnectionString({
    POSTGRES_PRISMA_URL: "postgresql://neon/pooled?sslmode=prefer",
    POSTGRES_URL: "postgresql://neon/direct",
  }),
  "postgresql://neon/pooled?sslmode=verify-full",
);
assert.equal(
  resolvePrismaConnectionString({
    POSTGRES_URL: "postgresql://neon/direct?sslmode=verify-ca",
  }),
  "postgresql://neon/direct?sslmode=verify-full",
);
assert.throws(
  () => resolvePrismaConnectionString({}),
  /Missing database connection string/,
);
console.log("PASS: Prisma runtime resolves local and Vercel Neon connection variables safely.");
