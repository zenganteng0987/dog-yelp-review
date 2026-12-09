// A dog's one-line Yelp review of the mirror dog, written to the entry file.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "★☆☆☆☆ The Mirror Dog: copies every bark, guards my hallway, and smells like absolutely nobody — one star, and he still won't drop the stick in his mouth.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
