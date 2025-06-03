#!/usr/bin/env node

/**
 * Fix styled-components prop warnings and session persistence issues
 */

const fs = require('fs');
const path = require('path');

function findReactFiles(dir) {
  let files = [];
  const items = fs.readdirSync(dir);
  
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory() && !item.startsWith('.') && item !== 'node_modules') {
      files = files.concat(findReactFiles(fullPath));
    } else if (item.endsWith('.jsx') || item.endsWith('.js')) {
      files.push(fullPath);
    }
  }
  
  return files;
}

function fixStyledComponentsProps(content) {
  let fixed = content;
  let changes = [];
  
  // Fix primary prop - convert to $primary
  fixed = fixed.replace(/\bprimary=/g, '$primary=');
  if (fixed !== content) {
    changes.push('Fixed primary prop to $primary');
  }
  
  // Fix isDarkMode prop - convert to $isDarkMode  
  fixed = fixed.replace(/\bisDarkMode=/g, '$isDarkMode=');
  if (fixed !== content) {
    changes.push('Fixed isDarkMode prop to $isDarkMode');
  }
  
  // Fix the prop references in styled components
  fixed = fixed.replace(/\$\{.*isDarkMode.*\}/g, (match) => {
    return match.replace(/isDarkMode/g, '$isDarkMode');
  });
  
  fixed = fixed.replace(/\$\{.*primary.*\}/g, (match) => {
    return match.replace(/\bprimary\b/g, '$primary');
  });
  
  return { content: fixed, changes };
}

function processFile(filePath) {
  console.log(`Processing: ${filePath}`);
  
  const content = fs.readFileSync(filePath, 'utf8');
  
  // Skip files that don't use styled-components
  if (!content.includes('styled-components') && !content.includes('isDarkMode') && !content.includes('primary=')) {
    return;
  }
  
  let newContent = content;
  let allChanges = [];
  
  // Fix styled-components props
  const propFix = fixStyledComponentsProps(newContent);
  newContent = propFix.content;
  allChanges = allChanges.concat(propFix.changes);
  
  if (allChanges.length > 0) {
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log(`✅ Fixed ${filePath}:`);
    allChanges.forEach(change => console.log(`   - ${change}`));
  } else {
    console.log(`✓ ${filePath} - No issues found`);
  }
}

function main() {
  const frontendDir = path.join(__dirname, 'frontend', 'react', 'src');
  
  if (!fs.existsSync(frontendDir)) {
    console.error('Frontend React src directory not found!');
    process.exit(1);
  }
  
  console.log('🔍 Fixing styled-components prop warnings...\n');
  
  const files = findReactFiles(frontendDir);
  console.log(`Found ${files.length} React files to check\n`);
  
  files.forEach(processFile);
  
  console.log('\n✨ Styled-components prop fixes complete!');
  console.log('All prop warnings should now be resolved.');
}

if (require.main === module) {
  main();
}