import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry =
  "I missed the deadline because my document kept asking, “Are you sure?” and eventually I wasn’t.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), entry, "utf8");
