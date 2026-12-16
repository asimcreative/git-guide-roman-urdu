#!/usr/bin/env node
// Checks the Markdown in this repository. No dependencies: `npm test`.
//
// 1. Required files exist and every chapter in docs/ is linked from the README.
// 2. Every relative link [text](path) or [text](path#anchor) points to a file
//    that exists, and the #anchor matches a heading in that file
//    (GitHub-style heading slugs). Fenced code blocks and inline code are ignored.
// 3. Every fenced code block is closed.
// 4. Every chapter has a title, an "Is chapter mein" contents list, a link back
//    to the README and at least one code block or table.
// 5. Every `git <subcommand>` written in a bash code block or in inline code is
//    a real Git subcommand (compared with `git help -a` from the installed Git),
//    an alias defined somewhere in the guide with `git config ... alias.NAME`,
//    or a well-known extension that is installed separately (EXTENSIONS).

import { execFile } from 'node:child_process';
import { readdir, readFile, stat } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const root = fileURLToPath(new URL('..', import.meta.url));
const IGNORED_DIRS = new Set(['node_modules', '.git']);
const CHAPTER_COUNT = 15;
// Git extensions that are installed separately, so they are not in `git help -a`.
const EXTENSIONS = new Set(['filter-repo', 'lfs']);

const REQUIRED_FILES = [
  'README.md',
  'CHANGELOG.md',
  'CONTRIBUTING.md',
  'LICENSE',
  'LICENSE-CODE',
  '.gitignore',
  'package.json',
];

async function findMarkdown(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!IGNORED_DIRS.has(entry.name)) out.push(...(await findMarkdown(join(dir, entry.name))));
    } else if (entry.name.toLowerCase().endsWith('.md')) {
      out.push(join(dir, entry.name));
    }
  }
  return out.sort();
}

/** Marks which lines are inside fenced code and records each block's language. */
function scan(markdown) {
  const lines = markdown.split('\n');
  const prose = [];
  const blocks = [];
  let fence = null;
  let block = null;
  lines.forEach((line, i) => {
    // Fences may sit inside a blockquote ("> ```bash").
    const bare = line.replace(/^\s*(>\s?)*/, '');
    const marker = bare.match(/^(```+|~~~+)\s*([\w-]*)\s*$/);
    if (fence) {
      prose.push('');
      if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2]) {
        blocks.push(block);
        fence = null;
        block = null;
      } else {
        block.lines.push(bare);
      }
      return;
    }
    if (marker) {
      fence = marker[1];
      block = { lang: marker[2].toLowerCase(), start: i + 1, lines: [] };
      prose.push('');
      return;
    }
    prose.push(line);
  });
  return { lines, prose, blocks, unclosedFence: fence !== null };
}

const stripInlineCode = (line) => line.replace(/(`+)[\s\S]*?\1/g, '');

/** GitHub-style heading slug. */
function slugify(heading) {
  return heading
    .trim()
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, '')
    .replace(/ /g, '-');
}

function headingSlugs(markdown) {
  const slugs = new Set();
  const seen = new Map();
  for (const line of scan(markdown).prose) {
    const match = line.match(/^#{1,6}\s+(.+?)\s*#*\s*$/);
    if (!match) continue;
    const text = match[1]
      .replace(/`([^`]*)`/g, '$1')
      .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/\*\*|__/g, '');
    const base = slugify(text);
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    slugs.add(count === 0 ? base : `${base}-${count}`);
  }
  return slugs;
}

const problems = [];
const toRel = (file) => relative(root, file).replaceAll('\\', '/');

// 1. Required files
for (const file of REQUIRED_FILES) {
  const info = await stat(join(root, file)).catch(() => null);
  if (!info || !info.isFile()) problems.push(`missing required file: ${file}`);
}

const files = await findMarkdown(root);
const sources = new Map();
for (const file of files) sources.set(file, (await readFile(file, 'utf8')).replace(/\r\n/g, '\n'));
const chapters = files.filter((file) => /^docs\/\d{2}-.+\.md$/.test(toRel(file)));
if (chapters.length !== CHAPTER_COUNT) problems.push(`expected ${CHAPTER_COUNT} chapters in docs/, found ${chapters.length}`);

const readme = sources.get(join(root, 'README.md')) ?? '';
for (const file of chapters) {
  const rel = toRel(file);
  if (!readme.includes(`](${rel})`)) problems.push(`README.md does not link to ${rel}`);
}

const slugCache = new Map();
async function slugsFor(file) {
  if (!slugCache.has(file)) {
    const source = sources.get(file) ?? (await readFile(file, 'utf8')).replace(/\r\n/g, '\n');
    slugCache.set(file, headingSlugs(source));
  }
  return slugCache.get(file);
}

// 2 and 3. Links, anchors and fences
let linkCount = 0;
for (const file of files) {
  const rel = toRel(file);
  const { prose, unclosedFence } = scan(sources.get(file));
  if (unclosedFence) problems.push(`${rel}: a fenced code block is never closed`);

  const linkRe = /!?\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g;
  for (let i = 0; i < prose.length; i += 1) {
    for (const match of stripInlineCode(prose[i]).matchAll(linkRe)) {
      const target = match[1];
      if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith('//')) continue;
      linkCount += 1;
      const [pathPart, anchor] = target.split('#');
      const targetFile = pathPart ? resolve(dirname(file), decodeURIComponent(pathPart)) : file;
      const info = await stat(targetFile).catch(() => null);
      if (!info) {
        problems.push(`${rel}:${i + 1}: broken link "${target}" (file not found)`);
        continue;
      }
      if (anchor !== undefined && info.isFile() && targetFile.toLowerCase().endsWith('.md')) {
        const slugs = await slugsFor(targetFile);
        if (!slugs.has(decodeURIComponent(anchor).toLowerCase())) {
          problems.push(`${rel}:${i + 1}: broken anchor "#${anchor}" in "${target}"`);
        }
      }
    }
  }
}

// 4. Chapter structure
const stats = [];
for (const file of chapters) {
  const rel = toRel(file);
  const { prose, blocks } = scan(sources.get(file));
  if (!/^# \S/.test(prose[0] ?? '')) problems.push(`${rel}: first line must be a "# " title`);
  if (!prose.some((line) => line === '## Is chapter mein')) problems.push(`${rel}: no "## Is chapter mein" contents list`);
  if (!prose.some((line) => line.includes('](../README.md#table-of-contents)'))) problems.push(`${rel}: no link back to the README`);
  const hasTable = prose.some((line) => /^\|\s*-{3,}/.test(line));
  if (!blocks.length && !hasTable) problems.push(`${rel}: no code blocks or tables`);
  const sections = prose.filter((line) => /^## /.test(line) && line !== '## Is chapter mein').length;
  stats.push([rel, sections, blocks.length]);
}

// 5. Git subcommands
let gitCommands = null;
try {
  const { stdout } = await promisify(execFile)('git', ['help', '-a']);
  gitCommands = new Set();
  for (const line of stdout.split('\n')) {
    const match = line.match(/^ {2,}([a-z][a-z0-9-]*)\b/);
    if (match) gitCommands.add(match[1]);
  }
} catch {
  console.warn('Skipping the Git subcommand check: git was not found.');
}

let commandCount = 0;
if (gitCommands) {
  const allText = [...sources.values()].join('\n');
  const aliases = new Set([...allText.matchAll(/\balias\.([a-z][\w-]*)/g)].map((m) => m[1]));
  const uses = [];
  for (const file of files) {
    const rel = toRel(file);
    const { prose, blocks } = scan(sources.get(file));
    for (const block of blocks) {
      if (!['bash', 'sh', 'shell', ''].includes(block.lang)) continue;
      block.lines.forEach((line, offset) => {
        const code = line.replace(/#.*$/, '');
        for (const match of code.matchAll(/(?:^|[\s;&|(])git\s+([a-z][a-z0-9-]*)/g)) {
          uses.push([`${rel}:${block.start + offset + 1}`, match[1]]);
        }
      });
    }
    prose.forEach((line, i) => {
      for (const match of line.matchAll(/`git\s+([a-z][a-z0-9-]*)[^`]*`/g)) uses.push([`${rel}:${i + 1}`, match[1]]);
    });
  }
  for (const [where, sub] of uses) {
    commandCount += 1;
    if (!gitCommands.has(sub) && !aliases.has(sub) && !EXTENSIONS.has(sub)) problems.push(`${where}: "git ${sub}" is not a Git subcommand`);
  }
}

console.log('Chapters (sections, code blocks):');
for (const [rel, sections, blocks] of stats) console.log(`  ${String(sections).padStart(3)} ${String(blocks).padStart(4)}  ${rel}`);
console.log('');
console.log(`Checked ${files.length} Markdown files, ${linkCount} relative links and ${commandCount} git commands.`);
if (problems.length) {
  console.log(`\n${problems.length} problem(s):`);
  for (const problem of problems) console.log(`  - ${problem}`);
  process.exit(1);
}
console.log('All links resolve, every chapter is complete and every git subcommand exists.');
