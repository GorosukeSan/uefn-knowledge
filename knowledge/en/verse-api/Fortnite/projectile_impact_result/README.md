# projectile_impact_result

> Summary: Where a projectile hit and what it hit. It arrives on `OnImpactEvent` of [fort_projectile_component](../fort_projectile_component/README.md).
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Use `Location` as the position of an explosion or decal, and `Normal` to line it up with the surface. `HitEntity` is `false` when the projectile hits something that is not an entity, such as terrain. Do not assume there is a target; always unwrap it with `if (Target := Result.HitEntity?)`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
# Result payload for a projectile impact.
projectile_impact_result<native><public> := struct<concrete>:
    # World-space location of the impact.
    Location<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    # World-space surface normal at the impact point.
    Normal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    # The entity that was hit, if the impact was against one (false for world geometry).
    HitEntity<native><public>:?entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Location` | `(/Verse.org/SpatialMath:)vector3` | Where it hit. |
| `Normal` | `(/Verse.org/SpatialMath:)vector3` | Direction the hit surface faces. |
| `HitEntity` | `?entity` | What it hit, or `false` if it was not an entity. |
