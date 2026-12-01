// boost-x-daily-entry — make.fun boost-x-daily-20261129-2300
//
// Reads POSTS.json (the list of our X quote posts boosting @makefunai),
// validates every entry as a canonical X status URL, and prints a
// deterministic summary. Node 22, standard library only, no network.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

interface PostsFile {
  posts: string[];
}

interface ParsedPost {
  url: string;
  handle: string;
  statusId: string;
}

const STATUS_URL_PATTERN = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/;

export function parseStatusUrl(url: string): ParsedPost | null {
  const match = STATUS_URL_PATTERN.exec(url.trim());
  if (match === null) {
    return null;
  }
  return { url: url.trim(), handle: match[1], statusId: match[2] };
}

export function loadPosts(path: string): string[] {
  const raw = readFileSync(path, "utf8");
  const data = JSON.parse(raw) as PostsFile;
  if (data === null || typeof data !== "object" || !Array.isArray(data.posts)) {
    throw new Error("POSTS.json must be an object with a posts array");
  }
  return data.posts.map((entry) => {
    if (typeof entry !== "string") {
      throw new Error("every entry in POSTS.json posts must be a string URL");
    }
    return entry;
  });
}

export function summarize(posts: string[]): string[] {
  const lines: string[] = [];
  const parsed: ParsedPost[] = [];
  for (const url of posts) {
    const post = parseStatusUrl(url);
    if (post === null) {
      throw new Error(`not an X status URL: ${url}`);
    }
    parsed.push(post);
  }
  lines.push(`posts: ${parsed.length}`);
  parsed.forEach((post, index) => {
    lines.push(`${index + 1}. @${post.handle} status ${post.statusId}`);
  });
  return lines;
}

function main(): void {
  const here = dirname(fileURLToPath(import.meta.url));
  const posts = loadPosts(join(here, "POSTS.json"));
  for (const line of summarize(posts)) {
    console.log(line);
  }
}

main();
