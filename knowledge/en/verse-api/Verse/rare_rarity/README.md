# rare_rarity

> Summary: rare_rarity
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
rare_rarity<public> := class<allocates>(uncommon_rarity):
    Color<override>:color = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Color` | `Color<override>:color = external {}` |  |

## Behavior in the editor
- v44.00: `Color of rare_rarity and a cast to uncommon_rarity` → `color=(R=0.177392,G=0.096786,B=0.870880) isUncommon=true`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Create an entity with rare_rarity
Mark(E:entity):rarity_component =
    rarity_component{Entity := E, Rarity := rare_rarity{}}

# Whether it is rare_rarity or higher
IsAtLeast(R:rarity)<decides><reads>:rare_rarity =
    rare_rarity[R]
```
