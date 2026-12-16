# Cookbook JSON review

- Recipe records scanned: 363
- JSON files found: 375
- Files changed by safe cleanup: 3
- Findings: 0

## Finding counts


## Findings


## Review policy

The completion pass fills missing descriptions from the recipe's own ingredients and method, estimates missing difficulty from recipe complexity, fills missing total-time strings from explicitly estimated prep/cook values, normalizes numeric source IDs, removes colliding IDs, and corrects image paths only when a matching repository image exists. Mechanical cleanup handles whitespace, difficulty capitalization, blank/placeholder list items, exact duplicate list items within one section, and empty optional sections. Recipes may omit active prep or cook timing when no reliable timed instruction cue exists; generated fields without support are removed and recipes with no supported active timing are left unestimated. Remaining content gaps, unusually long active-time estimates, and placeholder photography are reported rather than silently guessed.
