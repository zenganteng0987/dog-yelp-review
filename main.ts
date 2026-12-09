// A dog's one-line Yelp review of the automatic feeder, written to the entry file.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "★★★★★ The feeder drops 12 kibbles at 6 AM sharp, no 'not now' and no bath first — finally, service that understands a dog.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
