# Cookbook JSON review

- Recipe records scanned: 363
- JSON files found: 375
- Files changed by safe cleanup: 0
- Findings: 12

## Finding counts

- review:placeholder-image: 3
- review:unusually-high-active-time: 9

## Findings

- **REVIEW — unusually-high-active-time** `content/cookbook/data/arabic/mandi.json`: cookTime=183 minutes
- **REVIEW — unusually-high-active-time** `content/cookbook/data/indian/advanced-kitchen-king-masala.json`: prepTime=198 minutes
- **REVIEW — unusually-high-active-time** `content/cookbook/data/indian/dal-makhani.json`: cookTime=183 minutes
- **REVIEW — unusually-high-active-time** `content/cookbook/data/indian/idli.json`: prepTime=236 minutes
- **REVIEW — unusually-high-active-time** `content/cookbook/data/indian/kulfi.json`: prepTime=237 minutes
- **REVIEW — unusually-high-active-time** `content/cookbook/data/indian/paya-sorba.json`: cookTime=228 minutes
- **REVIEW — unusually-high-active-time** `content/cookbook/data/italian/italian-seasoning.json`: prepTime=240 minutes
- **REVIEW — unusually-high-active-time** `content/cookbook/data/italian/pizza-margherita.json`: prepTime=239 minutes
- **REVIEW — unusually-high-active-time** `content/cookbook/data/mexican/sour-cream.json`: prepTime=240 minutes
- **REVIEW — placeholder-image** `content/cookbook/data/turkish/adana-kebab.json`: assets/images/placeholder.png
- **REVIEW — placeholder-image** `content/cookbook/data/turkish/iskender-kebab.json`: assets/images/placeholder.png
- **REVIEW — placeholder-image** `content/cookbook/data/turkish/kunefe.json`: assets/images/placeholder.png

## Review policy

The completion pass fills missing descriptions from the recipe's own ingredients and method, estimates missing difficulty from recipe complexity, fills missing total-time strings from explicitly estimated prep/cook values, normalizes numeric source IDs, removes colliding IDs, and corrects image paths only when a matching repository image exists. Mechanical cleanup handles whitespace, difficulty capitalization, blank/placeholder list items, exact duplicate list items within one section, and empty optional sections. Remaining content gaps, unusually long active-time estimates, and placeholder photography are reported rather than silently guessed.
