#!/usr/bin/env node
/**
 * parse-content.js
 * Reads the source markdown file, splits on PAGE_BREAK markers,
 * and writes individual .md files to src/content/.
 * For *-sub-pages.md and *-pages.md files, splits into numbered pages.
 */

const fs = require('fs');
const path = require('path');

const SOURCE = path.join(__dirname, '..', '..', '..', 'Downloads', 'vc-sector-map-complete.md');
// Try the absolute path if relative fails
const SOURCE_ALT = '/Users/joachimclodic/Downloads/vc-sector-map-complete.md';
const OUTPUT_DIR = path.join(__dirname, '..', 'src', 'content');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const sourcePath = fs.existsSync(SOURCE) ? SOURCE : SOURCE_ALT;
const raw = fs.readFileSync(sourcePath, 'utf8');

// Split on PAGE_BREAK
const chunks = raw.split(/<!--\s*PAGE_BREAK\s*-->/);

const files = {};

for (const chunk of chunks) {
  const match = chunk.match(/<!--\s*FILE:\s*([^\s>]+)\s*-->/);
  if (!match) continue;
  const filename = match[1].trim();
  // Strip the FILE comment and leading/trailing whitespace
  const content = chunk.replace(/<!--\s*FILE:\s*[^\s>]+\s*-->/, '').trim();
  files[filename] = content;
}

/**
 * Detect sub-page boundaries within a combined markdown file.
 * A boundary is: a line that is `---` (possibly with whitespace),
 * preceded by a blank line, followed by a blank line and then a `# ` heading.
 * Returns array of content strings, one per sub-page.
 */
function splitIntoSubPages(content) {
  const lines = content.split('\n');
  const pages = [];
  let currentPage = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    // Detect boundary: current line is `---`, previous non-empty was blank (or start),
    // and next non-empty line is a `# ` heading
    if (trimmed === '---') {
      // Look ahead: skip blank lines, check for # heading
      let j = i + 1;
      while (j < lines.length && lines[j].trim() === '') j++;
      const nextNonBlank = j < lines.length ? lines[j].trim() : '';

      if (nextNonBlank.startsWith('# ') && currentPage.length > 0) {
        // Check that something meaningful came before (not just start of file)
        const pageContent = currentPage.join('\n').trim();
        if (pageContent.length > 0) {
          pages.push(pageContent);
          currentPage = [];
          i = j; // skip to the heading
          continue;
        }
      }
    }

    currentPage.push(line);
    i++;
  }

  // Push the last page
  const lastPage = currentPage.join('\n').trim();
  if (lastPage.length > 0) {
    pages.push(lastPage);
  }

  return pages.filter(p => p.length > 0);
}

// Process each file
for (const [filename, content] of Object.entries(files)) {
  const isSubPages = filename.includes('-sub-pages') ||
                     (filename.includes('-pages') && !filename.includes('overview'));

  if (isSubPages) {
    const subPages = splitIntoSubPages(content);
    if (subPages.length > 1) {
      const base = filename.replace('.md', '');
      subPages.forEach((page, idx) => {
        const outFile = `${base}-${idx + 1}.md`;
        fs.writeFileSync(path.join(OUTPUT_DIR, outFile), page);
        console.log(`  wrote ${outFile} (${page.length} chars)`);
      });
    } else {
      // Only one page, write as-is
      fs.writeFileSync(path.join(OUTPUT_DIR, filename), content);
      console.log(`  wrote ${filename} (${content.length} chars, no sub-pages found)`);
    }
  } else {
    fs.writeFileSync(path.join(OUTPUT_DIR, filename), content);
    console.log(`  wrote ${filename} (${content.length} chars)`);
  }
}

// Special handling: extract Cloud, Databases, DevOps sections from developer-tools.md
const devToolsPath = path.join(OUTPUT_DIR, 'developer-tools.md');
if (fs.existsSync(devToolsPath)) {
  const devTools = fs.readFileSync(devToolsPath, 'utf8');

  // Extract sections by H2 heading
  const sections = [
    { key: 'cloud', heading: /##\s+Cloud/i, outFile: 'developer-tools-cloud.md' },
    { key: 'databases', heading: /##\s+Databases?/i, outFile: 'developer-tools-databases.md' },
    { key: 'devops', heading: /##\s+DevOps/i, outFile: 'developer-tools-devops.md' },
  ];

  for (const { heading, outFile } of sections) {
    const lines = devTools.split('\n');
    let start = -1;
    let end = lines.length;

    for (let i = 0; i < lines.length; i++) {
      if (heading.test(lines[i])) {
        start = i;
        // Find next H2
        for (let j = i + 1; j < lines.length; j++) {
          if (/^##\s+/.test(lines[j])) {
            end = j;
            break;
          }
        }
        break;
      }
    }

    if (start >= 0) {
      const sectionContent = lines.slice(start, end).join('\n').trim();
      fs.writeFileSync(path.join(OUTPUT_DIR, outFile), sectionContent);
      console.log(`  wrote ${outFile} (extracted from developer-tools.md)`);
    } else {
      console.log(`  WARNING: could not find section for ${outFile}`);
    }
  }
}

console.log('\nDone! Files in src/content:');
fs.readdirSync(OUTPUT_DIR).sort().forEach(f => console.log(' ', f));
