#!/bin/bash
# Script to update the max-width in all React pages from 1200px to 1600px
for file in $(find frontend/react/src/pages -name "*.jsx" -type f); do
  sed -i 's/max-width: 1200px;/max-width: 1600px;/g' "$file"
  echo "Updated: $file"
done
