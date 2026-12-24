# fort_ability_projectile_point

> Summary: A part that fires one flying projectile at a set time in an ability.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
A [projectile_template](../projectile_template/README.md) does not fly when you only place it in the scene. This part is what launches it. Line up three with `Time` at 0.0, 0.1 and 0.2 for a three-shot burst.

```verse
Shot := fort_ability_projectile_point:
    Time := 0.2
    Projectile := fire_ball
    SpawnOffset := (/Verse.org/SpatialMath:)transform{Translation := vector3{Forward := 50.0}}
```

`Projectile` takes a type, not a value. It accepts a projectile prefab made in the editor or a `projectile_template` subclass written in Verse. Speed and gravity are set on the projectile's own [fort_projectile_component](../fort_projectile_component/README.md).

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
| Field | Type | Description |
| --- | --- | --- |
| `Projectile` | `concrete_subtype(projectile_template)` | The projectile type. Defaults to the plain `projectile_template`. |
| `SpawnOffset` | `(/Verse.org/SpatialMath:)transform` | Offset of the launch position and rotation. Move it forward if it touches the body. |

## Related
- [fort_template_ability](../fort_template_ability/README.md)
