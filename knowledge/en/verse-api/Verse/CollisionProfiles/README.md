# CollisionProfiles (module-level functions and values)

> Summary: CollisionProfiles (module-level functions and values)
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/CollisionProfiles`

## Values
| Name | Declaration | Description (digest) |
| --- | --- | --- |
| `StationaryIgnoreAll` | `StationaryIgnoreAll<public>:collision_profile = external {}` | Stationary collision channel, Ignore all channels |
| `StationaryOverlapAll` | `StationaryOverlapAll<public>:collision_profile = external {}` | Stationary collision channel, Overlap all channels |
| `StationaryBlockAll` | `StationaryBlockAll<public>:collision_profile = external {}` | Stationary collision channel, Block all channels |
| `DynamicIgnoreAll` | `DynamicIgnoreAll<public>:collision_profile = external {}` | Dynamic collision channel, Ignore all channels |
| `DynamicOverlapAll` | `DynamicOverlapAll<public>:collision_profile = external {}` | Dynamic collision channel, Overlap all channels |
| `DynamicBlockAll` | `DynamicBlockAll<public>:collision_profile = external {}` | Dynamic collision channel, Block all channels |
| `StationaryBlockVisible` | `StationaryBlockVisible<public>:collision_profile = external {}` | Stationary collision channel, Block all channels except visibility (used for e.g., invisible wall, glass) |
| `VisibilityOverlapAll` | `VisibilityOverlapAll<public>:collision_profile = external {}` | Visibility collision channel, Overlap all channel (used for e.g., visibility testing) |

## Functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Each profile's own channel, and the response when each profile's Channel is the other side (I/O/B, in the same order as the table rows)` → `StationaryIgnoreAll[stationary]=IIIIIIII StationaryOverlapAll[stationary]=OOOOOOOO StationaryBlockAll[stationary]=BBBBBBBB DynamicIgnoreAll[dynamic]=IIIIIIII DynamicOverlapAll[dynamic]=OOOOOOOO DynamicBlockAll[dynamic]=BBBBBBBB StationaryBlockVisible[stationary]=BBBBBBBI VisibilityOverlapAll[visibility]=OOOOOOOO `
