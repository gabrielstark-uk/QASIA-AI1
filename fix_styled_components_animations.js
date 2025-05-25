#!/usr/bin/env node

/**
 * Automated Fix for Styled-Components Keyframe Animation Errors
 * 
 * This script finds and fixes all instances of keyframe animations that need
 * to be wrapped with css`` template literals in styled-components v4+
 */

const fs = require('fs');
const path = require('path');

// Patterns to identify problematic keyframe usage
const ANIMATION_PATTERNS = [
  // Direct keyframe interpolation: animation: ${keyframeName}
  /animation:\s*\${([^}]+)}\s*([^;]+);/g,
  // Animation with multiple properties: animation: ${keyframe} 2s infinite;
  /animation:\s*\${([^}]+)}\s+([^;]+);/g,
];

// Pattern to check if css`` is already imported
const CSS_IMPORT_PATTERN = /import\s+.*{\s*.*css.*}\s+from\s+['"]styled-components['"]/;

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

function fixAnimationInterpolations(content) {
  let fixed = content;
  let changes = [];
  
  // Fix animation property interpolations
  fixed = fixed.replace(/animation:\s*\${([^}]+)}\s*([^;]*);/g, (match, keyframe, rest) => {
    const trimmedKeyframe = keyframe.trim();
    const trimmedRest = rest.trim();
    
    // Skip if already wrapped with css``
    if (match.includes('css`')) {
      return match;
    }
    
    // Handle conditional animations
    if (trimmedKeyframe.includes('?') || trimmedKeyframe.includes('props')) {
      // Complex interpolation - keep as is but wrap the keyframe part
      if (trimmedRest) {
        changes.push(`Fixed complex animation: ${match.substring(0, 50)}...`);
        return `animation: \${${trimmedKeyframe} ? css\`\${${trimmedKeyframe.split('?')[1].split(':')[0].trim()}} ${trimmedRest}\` : '${trimmedRest.includes('none') ? 'none' : 'none'}'};`;
      } else {
        changes.push(`Fixed simple animation: ${match.substring(0, 50)}...`);
        return `animation: \${css\`\${${trimmedKeyframe}} ${trimmedRest}\`};`;
      }
    } else {
      // Simple keyframe interpolation
      changes.push(`Fixed animation interpolation: ${match.substring(0, 50)}...`);
      if (trimmedRest) {
        return `animation: \${css\`\${${trimmedKeyframe}} ${trimmedRest}\`};`;
      } else {
        return `animation: \${css\`\${${trimmedKeyframe}}\`};`;
      }
    }
  });
  
  return { content: fixed, changes };
}

function ensureCssImport(content) {
  const hasStyledComponents = content.includes('styled-components');
  const hasCssImport = CSS_IMPORT_PATTERN.test(content);
  
  if (hasStyledComponents && !hasCssImport) {
    // Find the styled-components import and add css to it
    const styledImportMatch = content.match(/import\s+([^{]*{\s*[^}]*)\s*}\s+from\s+['"]styled-components['"]/);
    
    if (styledImportMatch) {
      const importContent = styledImportMatch[1];
      
      // Check if css is already included
      if (!importContent.includes('css')) {
        const newImport = importContent.includes('keyframes') 
          ? importContent.replace('keyframes', 'keyframes, css')
          : importContent + ', css';
        
        return content.replace(
          /import\s+([^{]*{\s*[^}]*)\s*}\s+from\s+['"]styled-components['"]/,
          `import ${newImport} } from 'styled-components'`
        );
      }
    }
  }
  
  return content;
}

function processFile(filePath) {
  console.log(`Processing: ${filePath}`);
  
  const content = fs.readFileSync(filePath, 'utf8');
  
  // Skip files that don't use styled-components
  if (!content.includes('styled-components')) {
    return;
  }
  
  // Skip files that don't have animation properties
  if (!content.includes('animation:')) {
    return;
  }
  
  let newContent = content;
  let allChanges = [];
  
  // Ensure css is imported
  newContent = ensureCssImport(newContent);
  if (newContent !== content) {
    allChanges.push('Added css import to styled-components');
  }
  
  // Fix animation interpolations
  const animationFix = fixAnimationInterpolations(newContent);
  newContent = animationFix.content;
  allChanges = allChanges.concat(animationFix.changes);
  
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
  
  console.log('🔍 Scanning for styled-components keyframe animation issues...\n');
  
  const files = findReactFiles(frontendDir);
  console.log(`Found ${files.length} React files to check\n`);
  
  files.forEach(processFile);
  
  console.log('\n✨ Styled-components keyframe animation fix complete!');
  console.log('All animation interpolations have been wrapped with css`` template literals.');
}

if (require.main === module) {
  main();
}