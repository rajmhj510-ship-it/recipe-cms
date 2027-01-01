import assert from "node:assert/strict";
import { resolvePrismaConnectionString } from "../lib/prisma-connection-string.ts";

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
