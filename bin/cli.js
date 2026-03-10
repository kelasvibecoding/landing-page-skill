#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

function copyRecursiveSync(src, dest) {
  const exists = fs.existsSync(src);
  const stats = exists && fs.statSync(src);
  const isDirectory = exists && stats.isDirectory();
  if (isDirectory) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    fs.readdirSync(src).forEach((childItemName) => {
      copyRecursiveSync(path.join(src, childItemName), path.join(dest, childItemName));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

const sourceAgentDir = path.join(__dirname, '..', '.agent');
const targetDir = process.cwd();
const targetAgentDir = path.join(targetDir, '.agent');

console.log('🚀 Injecting Landing Page Skill...');

if (!fs.existsSync(sourceAgentDir)) {
  console.error('❌ Error: Source .agent directory not found in the package.');
  process.exit(1);
}

try {
  // Copy .agent folder contents
  copyRecursiveSync(sourceAgentDir, targetAgentDir);
  
  // Also copy brief.md if it exists in the source root
  const sourceBrief = path.join(__dirname, '..', 'brief.md');
  const targetBrief = path.join(targetDir, 'brief.md');
  if (fs.existsSync(sourceBrief) && !fs.existsSync(targetBrief)) {
    fs.copyFileSync(sourceBrief, targetBrief);
    console.log('✅ Created brief.md template');
  }

  console.log('✅ Successfully injected landing-page-creator skill and workflows!');
  console.log('\nNext steps:');
  console.log('1. Open your agent-enabled editor (e.g. Cursor, VS Code with Gemini)');
  console.log('2. Use the /brief-to-stitch workflow or follow the landing-page-creator skill instructions.');
} catch (err) {
  console.error('❌ Error during injection:', err.message);
  process.exit(1);
}
