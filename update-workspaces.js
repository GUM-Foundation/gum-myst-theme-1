const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const packages = [
  "@myst-theme/article",
  "@myst-theme/book",
  "@myst-theme/common",
  "@myst-theme/diagrams",
  "@myst-theme/docs",
  "@myst-theme/frontmatter",
  "@myst-theme/icons",
  "@myst-theme/jupyter",
  "@myst-theme/landing-pages",
  "@myst-theme/providers",
  "@myst-theme/search",
  "@myst-theme/search-minisearch",
  "@myst-theme/site",
  "@myst-theme/styles",
  "myst-demo",
  "myst-to-react",
];

const packageJsonFiles = execSync('find . -name "package.json" -not -path "./node_modules/*"')
  .toString()
  .trim()
  .split('\n');

packageJsonFiles.forEach(file => {
  console.log();
  const content = JSON.parse(fs.readFileSync(file, 'utf-8'));

  if (content.dependencies) {
    for (const pkg of packages) {
      if (content.dependencies[pkg]) {
        content.dependencies[pkg] = 'workspace:*';
      }
    }
  }

  if (content.devDependencies) {
    for (const pkg of packages) {
      if (content.devDependencies[pkg]) {
        content.devDependencies[pkg] = 'workspace:*';
      }
    }
  }

  fs.writeFileSync(file, JSON.stringify(content, null, 2) + '\n');
});

console.log('Done.');
