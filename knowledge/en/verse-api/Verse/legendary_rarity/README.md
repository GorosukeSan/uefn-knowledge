# legendary_rarity

> Summary: legendary_rarity
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
legendary_rarity<public> := class<allocates>(epic_rarity):
    Color<override>:color = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Color` | `Color<override>:color = external {}` |  |

## Behavior in the editor
- v44.00: `Color of legendary_rarity, cast to epic_rarity, and comparing two created instances with =` → `color=(R=0.583742,G=0.395766,B=0.059477) isEpic=true unique=different`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Create an entity with legendary_rarity
Mark(E:entity):rarity_component =
    rarity_component{Entity := E, Rarity := legendary_rarity{}}

# Whether it is legendary_rarity or higher
IsAtLeast(R:rarity)<decides><reads>:legendary_rarity =
    legendary_rarity[R]
```
