# uncommon_rarity

> Summary: uncommon_rarity
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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
- Partially verified (v44.00, in the editor): `Color of uncommon_rarity and cast to common_rarity` → `color=(R=0.082672,G=0.175590,B=0.024076) isCommon=true kind=uncommon`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# uncommon_rarity を付けた entity を作る
Mark(E:entity):rarity_component =
    rarity_component{Entity := E, Rarity := uncommon_rarity{}}

# uncommon_rarity 以上かどうか
IsAtLeast(R:rarity)<decides><reads>:uncommon_rarity =
    uncommon_rarity[R]
```
