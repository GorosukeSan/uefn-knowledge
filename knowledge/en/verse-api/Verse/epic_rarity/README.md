# epic_rarity

> Summary: epic_rarity
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
epic_rarity<public> := class<allocates>(rare_rarity):
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Color` | `Color<override>:color = external {}` |  |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Color of epic_rarity and casts to rare_rarity / legendary_rarity` → `color=(R=0.133192,G=0.040255,B=0.191768) isRare=true isLegendary=false`
