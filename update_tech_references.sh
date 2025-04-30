#!/bin/bash
# Script to update "unprecedented technology" to "unrivaled tech" in all files

# Create a log file to track changes
LOG_FILE="tech_reference_updates.log"
echo "Reference Updates Log ($(date))" > $LOG_FILE

# Find all occurrences across the codebase (case-insensitive)
echo "Searching for references..."

# First, update exact phrase 'UNPRECEDENTED TECHNOLOGY'
find . -type f \( -name "*.py" -o -name "*.jsx" -o -name "*.js" -o -name "*.html" -o -name "*.css" -o -name "*.md" \) -exec grep -l "UNPRECEDENTED TECHNOLOGY" {} \; | while read file; do
  sed -i 's/UNPRECEDENTED TECHNOLOGY/UNRIVALED TECH/g' "$file"
  echo "Updated (all caps): $file" >> $LOG_FILE
done

# Then, update mixed case 'Unprecedented Technology'
find . -type f \( -name "*.py" -o -name "*.jsx" -o -name "*.js" -o -name "*.html" -o -name "*.css" -o -name "*.md" \) -exec grep -l "Unprecedented Technology" {} \; | while read file; do
  sed -i 's/Unprecedented Technology/Unrivaled Tech/g' "$file"
  echo "Updated (title case): $file" >> $LOG_FILE
done

# Finally, update lowercase 'unprecedented technology'
find . -type f \( -name "*.py" -o -name "*.jsx" -o -name "*.js" -o -name "*.html" -o -name "*.css" -o -name "*.md" \) -exec grep -l "unprecedented technology" {} \; | while read file; do
  sed -i 's/unprecedented technology/unrivaled tech/g' "$file"
  echo "Updated (lowercase): $file" >> $LOG_FILE
done

echo "All references updated. See $LOG_FILE for details."
