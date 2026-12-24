# uncommon_rarity

> Summary: uncommon_rarity
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
uncommon_rarity<public> := class<allocates>(common_rarity):
    Color<override>:color = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Color` | `Color<override>:color = external {}` |  |

## Behavior in the editor
- v44.00: `Color of uncommon_rarity and cast to common_rarity` → `color=(R=0.082672,G=0.175590,B=0.024076) isCommon=true kind=uncommon`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Create an entity with uncommon_rarity
Mark(E:entity):rarity_component =
    rarity_component{Entity := E, Rarity := uncommon_rarity{}}

# Whether it is uncommon_rarity or higher
IsAtLeast(R:rarity)<decides><reads>:uncommon_rarity =
    uncommon_rarity[R]
```
