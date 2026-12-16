import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const files = execFileSync("git", ["ls-files","--cached","--others","--exclude-standard","-z"], {encoding:"utf8"}).split("\0").filter(Boolean);
const privateFile = /(^|\/)(?:\.env(?!\.example$)(?:\.|$)|\.local\/|playwright-report\/|test-results\/|storageState\.json$)/;
const secretValue = /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\bsb_secret_[A-Za-z0-9_-]{24,}|\beyJ[A-Za-z0-9_-]{12,}\.eyJ[A-Za-z0-9_-]{16,}\.[A-Za-z0-9_-]{20,}/;
let failures=0;
for (const file of files) {
  if (privateFile.test(file) || secretValue.test(readFileSync(file,"utf8"))) {
    failures += 1;
    console.error("Review sensitive material in " + file);
  }
}
if (failures) process.exitCode=1;
else console.log("No forbidden paths or recognized secret patterns in " + files.length + " project files.");
