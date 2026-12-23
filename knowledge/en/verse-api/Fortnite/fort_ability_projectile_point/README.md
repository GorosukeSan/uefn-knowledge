# fort_ability_projectile_point

> Summary: Fires a projectile defined by a projectile_template.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
# Fires a projectile defined by a projectile_template.
fort_ability_projectile_point<native><public> := class<concrete>(fort_ability_timeline_element_point):
    @editable {}
    # Which projectile to spawn (class handle; defaults to the base template).
    Projectile<native><public>:concrete_subtype(projectile_template) = external {}

    @editable {}
    # Local offset from the spawn socket. Use to nudge the muzzle position/rotation.
    SpawnOffset<native><public>:(/Verse.org/SpatialMath:)transform = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Projectile` `@editable` | `Projectile<native><public>:concrete_subtype(projectile_template) = external {}` | Which projectile to spawn (class handle; defaults to the base template). |
| `SpawnOffset` `@editable` | `SpawnOffset<native><public>:(/Verse.org/SpatialMath:)transform = external {}` | Local offset from the spawn socket. Use to nudge the muzzle position/rotation. |
