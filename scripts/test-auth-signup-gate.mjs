import assert from "node:assert/strict";
import { isMemberSignupEnabled } from "../lib/auth/signup.ts";

const originalVercelEnv = process.env.VERCEL_ENV;
const originalSignupSetting = process.env.NEON_AUTH_SIGNUP_ENABLED;

const cases = [
  { name: "production defaults to closed", vercel: "production", configured: undefined, expected: false },
  { name: "production can be explicitly enabled", vercel: "production", configured: "true", expected: true },
  { name: "preview defaults to open", vercel: "preview", configured: undefined, expected: true },
  { name: "preview can be explicitly closed", vercel: "preview", configured: "false", expected: false },
  { name: "local development defaults to open", vercel: undefined, configured: undefined, expected: true },
];

try {
  for (const testCase of cases) {
    if (testCase.vercel === undefined) delete process.env.VERCEL_ENV;
    else process.env.VERCEL_ENV = testCase.vercel;

    if (testCase.configured === undefined) delete process.env.NEON_AUTH_SIGNUP_ENABLED;
    else process.env.NEON_AUTH_SIGNUP_ENABLED = testCase.configured;

    assert.equal(isMemberSignupEnabled(), testCase.expected, testCase.name);
    console.log("PASS:", testCase.name);
  }
} finally {
  if (originalVercelEnv === undefined) delete process.env.VERCEL_ENV;
  else process.env.VERCEL_ENV = originalVercelEnv;

  if (originalSignupSetting === undefined) delete process.env.NEON_AUTH_SIGNUP_ENABLED;
  else process.env.NEON_AUTH_SIGNUP_ENABLED = originalSignupSetting;
}
