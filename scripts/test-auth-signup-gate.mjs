import assert from "node:assert/strict";
import { isBlockedMemberSignupRequest, isMemberAuthConfigured, isMemberSignupEnabled } from "../lib/auth/signup.ts";

const originalVercelEnv = process.env.VERCEL_ENV;
const originalNodeEnv = process.env.NODE_ENV;
const originalSignupSetting = process.env.NEON_AUTH_SIGNUP_ENABLED;
const originalAuthUrl = process.env.NEON_AUTH_BASE_URL;
const originalCookieSecret = process.env.NEON_AUTH_COOKIE_SECRET;

const requestCases = [
  { name: "email signup is blocked when registration is closed", method: "POST", path: "/api/auth/sign-up/email", expected: true },
  { name: "social sign-in is blocked when registration is closed", method: "POST", path: "/api/auth/sign-in/social", expected: true },
  { name: "nested sign-up endpoints are blocked", method: "POST", path: "/api/auth/sign-up/phone-number", expected: true },
  { name: "ordinary email sign-in remains available", method: "POST", path: "/api/auth/sign-in/email", expected: false },
  { name: "session reads remain available", method: "GET", path: "/api/auth/get-session", expected: false },
  { name: "non-POST sign-up requests are not treated as account creation", method: "GET", path: "/api/auth/sign-up/email", expected: false },
];

const authConfigurationCases = [
  { name: "missing Auth URL is not configured", url: undefined, secret: "x".repeat(32), expected: false },
  { name: "missing cookie secret is not configured", url: "https://auth.example.test", secret: undefined, expected: false },
  { name: "short cookie secret is not configured", url: "https://auth.example.test", secret: "short", expected: false },
  { name: "valid Auth URL and cookie secret are configured", url: "https://auth.example.test", secret: "x".repeat(32), expected: true },
];

const cases = [
  { name: "Vercel production defaults to closed", vercel: "production", node: "production", configured: undefined, expected: false },
  { name: "non-Vercel production defaults to closed", vercel: undefined, node: "production", configured: undefined, expected: false },
  { name: "production can be explicitly enabled", vercel: "production", node: "production", configured: "true", expected: true },
  { name: "preview defaults to open", vercel: "preview", node: "production", configured: undefined, expected: true },
  { name: "preview can be explicitly closed", vercel: "preview", node: "production", configured: "false", expected: false },
  { name: "local development defaults to open", vercel: undefined, node: "development", configured: undefined, expected: true },
];

try {
  for (const testCase of requestCases) {
    assert.equal(isBlockedMemberSignupRequest(testCase.method, testCase.path), testCase.expected, testCase.name);
    console.log("PASS:", testCase.name);
  }

  for (const testCase of authConfigurationCases) {
    if (testCase.url === undefined) delete process.env.NEON_AUTH_BASE_URL;
    else process.env.NEON_AUTH_BASE_URL = testCase.url;

    if (testCase.secret === undefined) delete process.env.NEON_AUTH_COOKIE_SECRET;
    else process.env.NEON_AUTH_COOKIE_SECRET = testCase.secret;

    assert.equal(isMemberAuthConfigured(), testCase.expected, testCase.name);
    console.log("PASS:", testCase.name);
  }

  for (const testCase of cases) {
    if (testCase.vercel === undefined) delete process.env.VERCEL_ENV;
    else process.env.VERCEL_ENV = testCase.vercel;

    process.env.NODE_ENV = testCase.node;

    if (testCase.configured === undefined) delete process.env.NEON_AUTH_SIGNUP_ENABLED;
    else process.env.NEON_AUTH_SIGNUP_ENABLED = testCase.configured;

    assert.equal(isMemberSignupEnabled(), testCase.expected, testCase.name);
    console.log("PASS:", testCase.name);
  }
} finally {
  if (originalVercelEnv === undefined) delete process.env.VERCEL_ENV;
  else process.env.VERCEL_ENV = originalVercelEnv;

  if (originalNodeEnv === undefined) delete process.env.NODE_ENV;
  else process.env.NODE_ENV = originalNodeEnv;

  if (originalSignupSetting === undefined) delete process.env.NEON_AUTH_SIGNUP_ENABLED;
  else process.env.NEON_AUTH_SIGNUP_ENABLED = originalSignupSetting;

  if (originalAuthUrl === undefined) delete process.env.NEON_AUTH_BASE_URL;
  else process.env.NEON_AUTH_BASE_URL = originalAuthUrl;

  if (originalCookieSecret === undefined) delete process.env.NEON_AUTH_COOKIE_SECRET;
  else process.env.NEON_AUTH_COOKIE_SECRET = originalCookieSecret;
}
