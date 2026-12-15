import fs from "node:fs";

const reportPath = process.argv[2];
const report = JSON.parse(fs.readFileSync(reportPath, "utf8"));
console.log("Full dependency audit summary:", JSON.stringify(report.metadata?.vulnerabilities ?? {}));

for (const [name, item] of Object.entries(report.vulnerabilities ?? {})) {
  const advisories = (item.via ?? [])
    .filter((entry) => typeof entry === "object")
    .map((entry) => entry.title);
  console.log(
    [
      name,
      "severity=" + item.severity,
      "direct=" + item.isDirect,
      "range=" + item.range,
      "fixAvailable=" + JSON.stringify(item.fixAvailable),
      "advisories=" + advisories.join(" | "),
    ].join(" :: "),
  );
}
