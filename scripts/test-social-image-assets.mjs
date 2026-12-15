import assert from "node:assert/strict";
import { isAllowedSocialImageUrl } from "../lib/social-image-assets.ts";

const deploymentOrigin = "https://recipes.example";

const cases = [
  {
    name: "same-origin public image is allowed",
    url: new URL("/logo.png", deploymentOrigin),
    expected: true,
  },
  {
    name: "legacy cookbook image from the exact trusted GitHub repository is allowed",
    url: new URL("https://raw.githubusercontent.com/rajmhj510-ship-it/recipe-cookbook/main/assets/images/spanish/churros.jpg"),
    expected: true,
  },
  {
    name: "arbitrary external host is rejected",
    url: new URL("https://images.example.test/churros.jpg"),
    expected: false,
  },
  {
    name: "different GitHub repository is rejected",
    url: new URL("https://raw.githubusercontent.com/another-owner/recipe-cookbook/main/churros.jpg"),
    expected: false,
  },
  {
    name: "lookalike GitHub hostname is rejected",
    url: new URL("https://raw.githubusercontent.com.evil.example/rajmhj510-ship-it/recipe-cookbook/churros.jpg"),
    expected: false,
  },
  {
    name: "insecure HTTP GitHub image is rejected",
    url: new URL("http://raw.githubusercontent.com/rajmhj510-ship-it/recipe-cookbook/main/churros.jpg"),
    expected: false,
  },
  {
    name: "repository-name prefix collision is rejected",
    url: new URL("https://raw.githubusercontent.com/rajmhj510-ship-it/recipe-cookbook-evil/main/churros.jpg"),
    expected: false,
  },
];

for (const testCase of cases) {
  assert.equal(
    isAllowedSocialImageUrl(testCase.url, deploymentOrigin),
    testCase.expected,
    testCase.name,
  );
  console.log(`PASS: ${testCase.name}`);
}
