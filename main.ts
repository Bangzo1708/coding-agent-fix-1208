// One Sentence That Fixes Coding Agents
//
// The failure mode this line targets is the hallucinated call: an agent
// confidently invoking an API, flag, or option it has never actually seen,
// then building a whole patch on top of a signature that does not exist.
// The sentence therefore pairs a precise trigger (anything not seen in
// this repo) with a concrete check (look at the real definition) and a
// hard fallback (admit it is unconfirmed instead of inventing it).

import { mkdirSync, writeFileSync } from "node:fs";

interface PromptLineParts {
  /** The moment the rule fires, stated so an agent can self-check. */
  trigger: string;
  /** The concrete verification step that closes the skipped loop. */
  check: string;
  /** What to do when verification fails, instead of guessing. */
  fallback: string;
}

const parts: PromptLineParts = {
  trigger:
    "Before calling any API, flag, or config key you have not seen in this repo",
  check: "grep its definition in the installed code",
  fallback: "unconfirmed means say so, never invent a signature",
};

function assembleLine(p: PromptLineParts): string {
  // One sentence, one line: trigger, then the check, then the fallback,
  // joined with punctuation an agent can parse at a glance.
  return `${p.trigger}, ${p.check}; ${p.fallback}.`;
}

function validateLine(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("entry line must be a single line");
  }
  // The gate counts UTF-8 characters; spread iterates code points,
  // which matches how a reader counts characters in the sentence.
  const characterCount = [...trimmed].length;
  if (characterCount > 200) {
    throw new Error(
      `entry line is ${characterCount} characters, over the 200 limit`,
    );
  }
  if (!trimmed.endsWith(".")) {
    throw new Error("entry line must read as one complete sentence");
  }
  return trimmed;
}

function main(): void {
  const line = validateLine(assembleLine(parts));
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
}

main();
