// Tiny static server + markdown rendering API for the playbook viewer.
// Renders MD server-side (one library load, clean cached output) instead of
// shipping a markdown parser to the browser.

const express = require('express');
const path = require('path');
const fs = require('fs');
const { marked } = require('marked');

const app = express();
const PORT = 3030;  // 3030 to avoid clashing with project 01 on 3000
const DOCS_DIR = path.join(__dirname, 'docs');

// Configure marked: GitHub-flavored, render task lists as checkboxes.
marked.use({
  gfm: true,
  breaks: false,
  pedantic: false,
});

// List all docs under /docs/. Used by the sidebar.
app.get('/api/index', (req, res) => {
  const files = fs.readdirSync(DOCS_DIR)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((filename) => {
      const fullPath = path.join(DOCS_DIR, filename);
      const stat = fs.statSync(fullPath);
      const head = fs.readFileSync(fullPath, 'utf8').slice(0, 600);
      const titleMatch = head.match(/^#\s+(.+)$/m);
      return {
        slug: filename.replace(/\.md$/, ''),
        filename,
        title: titleMatch ? titleMatch[1].trim() : filename,
        size_bytes: stat.size,
        modified: stat.mtime.toISOString(),
      };
    });
  res.json({ count: files.length, files });
});

// Render one markdown file to HTML.
app.get('/api/doc/:slug', (req, res) => {
  // Strict slug check — only allow filenames we shipped, no path traversal.
  if (!/^[a-z0-9-]+$/i.test(req.params.slug)) {
    return res.status(400).json({ error: 'Invalid slug' });
  }
  const filePath = path.join(DOCS_DIR, req.params.slug + '.md');
  if (!filePath.startsWith(DOCS_DIR)) {
    return res.status(400).json({ error: 'Bad path' });
  }
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'Not found' });
  }
  const md = fs.readFileSync(filePath, 'utf8');
  const stat = fs.statSync(filePath);
  res.json({
    slug: req.params.slug,
    filename: req.params.slug + '.md',
    html: marked.parse(md),
    size_bytes: stat.size,
    modified: stat.mtime.toISOString(),
  });
});

// Serve the static frontend. `extensions: ['html']` lets us use clean URLs.
app.use(express.static(path.join(__dirname, 'public'), { extensions: ['html'] }));

app.listen(PORT, () => {
  console.log(`Playbook viewer running at http://localhost:${PORT}`);
});
