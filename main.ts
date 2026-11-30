const ENTRY_LINE: string = "My smart home is so smart it judges me silently every time I forget to turn off the lights";

if (ENTRY_LINE.length < 1 || ENTRY_LINE.length > 140) {
  throw new Error(`Entry must be 1-140 characters, got ${ENTRY_LINE.length}`);
}

import { writeFile } from "fs/promises";
await writeFile("/output/entry.txt", ENTRY_LINE, "utf-8");