# Cookbook JSON review

- Recipe records scanned: 363
- JSON files found: 375
- Files changed by safe cleanup: 0
- Findings: 3

## Finding counts

- review:missing-or-unsafe-image: 3

## Findings

- **REVIEW — missing-or-unsafe-image** `content/cookbook/data/turkish/adana-kebab.json`: /cookbook/images/turkish/adana-kebab.webp
- **REVIEW — missing-or-unsafe-image** `content/cookbook/data/turkish/iskender-kebab.json`: /cookbook/images/turkish/iskender-kebab.webp
- **REVIEW — missing-or-unsafe-image** `content/cookbook/data/turkish/kunefe.json`: /cookbook/images/turkish/kunefe.webp

## Review policy

The completion pass fills missing descriptions from the recipe's own ingredients and method, estimates missing difficulty from recipe complexity, fills missing total-time strings from explicitly estimated prep/cook values, normalizes numeric source IDs, removes colliding IDs, and corrects image paths only when a matching repository image exists. Mechanical cleanup handles whitespace, difficulty capitalization, blank/placeholder list items, exact duplicate list items within one section, and empty optional sections. Remaining content gaps, unusually long active-time estimates, and placeholder photography are reported rather than silently guessed.
