// Ensure .next/server/pages-manifest.json exists for OpenNext bundle (App Router-only build may omit it)
const fs = require("fs");
const path = require("path");

const manifestPath = path.join(".next", "server", "pages-manifest.json");

try {
  fs.mkdirSync(path.dirname(manifestPath), { recursive: true });
  if (!fs.existsSync(manifestPath)) {
    fs.writeFileSync(manifestPath, "{}");
    console.log("Created placeholder pages-manifest.json");
  }
} catch (err) {
  console.error("Failed to ensure pages-manifest.json", err);
  process.exit(1);
}
