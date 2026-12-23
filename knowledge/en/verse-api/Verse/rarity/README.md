# rarity

> Summary: Rarity may be used by gameplay and presentation systems to classify and rank things.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Rarity may be used by gameplay and presentation systems to classify and rank things.
rarity<native><public> := class<castable><concrete><unique><allocates>:
    @editable
    Color<native><public>:color = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Color` `@editable` | `Color<native><public>:color = external {}` |  |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Color of rarity{} and common_rarity{}` → `rarity=(R=0.215864,G=0.215845,B=0.215845) common=(R=0.215864,G=0.215845,B=0.215845)`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

using { /Verse.org/Colors }

# 段階の番号（基底は 0）
Tier(R:rarity):int =
    if (legendary_rarity[R]) then 5
    else if (epic_rarity[R]) then 4
    else if (rare_rarity[R]) then 3
    else if (uncommon_rarity[R]) then 2
    else if (common_rarity[R]) then 1
    else 0
```
