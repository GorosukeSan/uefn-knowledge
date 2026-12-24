# epic_rarity

> Summary: epic_rarity
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
epic_rarity<public> := class<allocates>(rare_rarity):
    Color<override>:color = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Color` | `Color<override>:color = external {}` |  |

## Behavior in the editor
- v44.00: `Color of epic_rarity and casts to rare_rarity / legendary_rarity` → `color=(R=0.133192,G=0.040255,B=0.191768) isRare=true isLegendary=false`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Create an entity with epic_rarity
Mark(E:entity):rarity_component =
    rarity_component{Entity := E, Rarity := epic_rarity{}}

# Whether it is epic_rarity or higher
IsAtLeast(R:rarity)<decides><reads>:epic_rarity =
    epic_rarity[R]
```
