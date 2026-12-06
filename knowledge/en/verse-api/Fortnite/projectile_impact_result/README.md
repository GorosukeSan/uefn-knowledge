# projectile_impact_result

> Summary: Result payload for a projectile impact.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
# Result payload for a projectile impact.
projectile_impact_result<native><public> := struct<concrete>:
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Location` | `Location<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | World-space location of the impact. |
| `Normal` | `Normal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | World-space surface normal at the impact point. |
| `HitEntity` | `HitEntity<native><public>:?entity = external {}` | The entity that was hit, if the impact was against one (false for world geometry). |
