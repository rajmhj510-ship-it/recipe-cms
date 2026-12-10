# Cookbook JSON review

- Recipe records scanned: 363
- JSON files found: 375
- Files changed by safe cleanup: 0
- Findings: 25

## Finding counts

- review:placeholder-image: 3
- review:total-time-shorter-than-prep-and-cook: 21
- review:unusually-high-active-time: 1

## Findings

- **REVIEW — total-time-shorter-than-prep-and-cook** `content/cookbook/data/chinese/crispy-fried-lettuce.json`: total=20 min; prep+cook=40 min
- **REVIEW — total-time-shorter-than-prep-and-cook** `content/cookbook/data/chinese/hot-garlic-chicken.json`: total=35 min; prep+cook=58 min
- **REVIEW — total-time-shorter-than-prep-and-cook** `content/cookbook/data/chinese/julienne-carrot-salad.json`: total=20 min; prep+cook=48 min
- **REVIEW — total-time-shorter-than-prep-and-cook** `content/cookbook/data/continental/bouquet-garni.json`: total=5 min; prep+cook=32 min
- **REVIEW — total-time-shorter-than-prep-and-cook** `content/cookbook/data/continental/club-sandwich.json`: total=20 min; prep+cook=40 min
- **REVIEW — total-time-shorter-than-prep-and-cook** `content/cookbook/data/continental/egg-mayonnaise.json`: total=30 min; prep+cook=48 min
- **REVIEW — total-time-shorter-than-prep-and-cook** `content/cookbook/data/continental/mutton-broth.json`: total=150 min; prep+cook=178 min
- **REVIEW — total-time-shorter-than-prep-and-cook** `content/cookbook/data/continental/pasta-salad.json`: total=30 min; prep+cook=50 min
- **REVIEW — total-time-shorter-than-prep-and-cook** `content/cookbook/data/continental/pineapple-cheese-cherry-sticks.json`: total=15 min; prep+cook=90 min
- **REVIEW — total-time-shorter-than-prep-and-cook** `content/cookbook/data/indian/baingan-bharta.json`: total=50 min; prep+cook=68 min
- **REVIEW — total-time-shorter-than-prep-and-cook** `content/cookbook/data/indian/boondi-raita.json`: total=20 min; prep+cook=48 min
- **REVIEW — total-time-shorter-than-prep-and-cook** `content/cookbook/data/indian/chana-masala.json`: total=80 min; prep+cook=110 min
- **REVIEW — total-time-shorter-than-prep-and-cook** `content/cookbook/data/indian/classic-chole.json`: total=60 min; prep+cook=131 min
- **REVIEW — total-time-shorter-than-prep-and-cook** `content/cookbook/data/indian/coconut-chutney.json`: total=15 min; prep+cook=42 min
- **REVIEW — total-time-shorter-than-prep-and-cook** `content/cookbook/data/indian/curd-rice.json`: total=30 min; prep+cook=50 min
- **REVIEW — total-time-shorter-than-prep-and-cook** `content/cookbook/data/indian/kachumber-salad.json`: total=15 min; prep+cook=42 min
- **REVIEW — total-time-shorter-than-prep-and-cook** `content/cookbook/data/indian/kadai-mushroom.json`: total=18 min; prep+cook=35 min
- **REVIEW — total-time-shorter-than-prep-and-cook** `content/cookbook/data/indian/raita.json`: total=10 min; prep+cook=42 min
- **REVIEW — total-time-shorter-than-prep-and-cook** `content/cookbook/data/italian/fettuccine-alfredo-sauce.json`: total=15 min; prep+cook=34 min
- **REVIEW — total-time-shorter-than-prep-and-cook** `content/cookbook/data/italian/fettuccine-with-basil-pesto.json`: total=25 min; prep+cook=42 min
- **REVIEW — unusually-high-active-time** `content/cookbook/data/mexican/sour-cream.json`: prepTime=360 minutes
- **REVIEW — total-time-shorter-than-prep-and-cook** `content/cookbook/data/thai/gai-pad-khing.json`: total=20 min; prep+cook=48 min
- **REVIEW — placeholder-image** `content/cookbook/data/turkish/adana-kebab.json`: assets/images/placeholder.png
- **REVIEW — placeholder-image** `content/cookbook/data/turkish/iskender-kebab.json`: assets/images/placeholder.png
- **REVIEW — placeholder-image** `content/cookbook/data/turkish/kunefe.json`: assets/images/placeholder.png

## Review policy

The completion pass fills missing descriptions from the recipe's own ingredients and method, estimates missing difficulty from recipe complexity, fills missing total-time strings from explicitly estimated prep/cook values, normalizes numeric source IDs, removes colliding IDs, and corrects image paths only when a matching repository image exists. Mechanical cleanup handles whitespace, difficulty capitalization, blank/placeholder list items, exact duplicate list items within one section, and empty optional sections. Remaining content gaps, unusually long active-time estimates, and placeholder photography are reported rather than silently guessed.
