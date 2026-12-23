# rare_rarity

> Summary: rare_rarity
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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
- Partially verified (v44.00, in the editor): `Color of rare_rarity and a cast to uncommon_rarity` → `color=(R=0.177392,G=0.096786,B=0.870880) isUncommon=true`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# rare_rarity を付けた entity を作る
Mark(E:entity):rarity_component =
    rarity_component{Entity := E, Rarity := rare_rarity{}}

# rare_rarity 以上かどうか
IsAtLeast(R:rarity)<decides><reads>:rare_rarity =
    rare_rarity[R]
```
