# legendary_rarity

> Summary: legendary_rarity
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
legendary_rarity<public> := class<allocates>(epic_rarity):
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Color` | `Color<override>:color = external {}` |  |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Color of legendary_rarity, cast to epic_rarity, and comparing two created instances with =` → `color=(R=0.583742,G=0.395766,B=0.059477) isEpic=true unique=different`
