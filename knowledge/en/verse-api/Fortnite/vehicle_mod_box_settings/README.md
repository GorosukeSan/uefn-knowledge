# vehicle_mod_box_settings

> Summary: Settings for vehicle mod boxes, used with vehicle_mod_box_spawner_device.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Settings for vehicle mod boxes, used with vehicle_mod_box_spawner_device.
vehicle_mod_box_settings<public> := class<final><public>:
    # A custom paint color on the mod box.
    #  * If the associated mod box uses default visuals, it becomes a blank box with that paint color.
    #  * Setting this value to `false` removes any custom paint color.
    var PaintColor<public>:?color = external {}

    # A custom icon on the mod box. Attempting to return this value will fail unless it's your own texture.
    #  * If the associated mod box uses default visuals, it becomes a blank box with that icon.
    #  * Setting this value to `false` removes any custom icon.
    var Icon<public>:?texture = external {}

    # The custom color of the icon on the mod box. This value has no effect if this entry's icon is not set.
    #  * Setting this value to `false` removes any custom icon color.
    var IconColor<public>:?color = external {}

    # The scale multiplier of the icon on the mod box, clamped between `0.1` and `2.0`. This value has no effect if this entry's icon is not set.
    #  * This value defaults to `1.0`.
    var IconScale<public>:float = external {}

    # Reset visual settings and make the associated mod box use its default non-customized visuals.
    #  * Fails if this is a custom list entry set to `Empty Slot`.
    ApplyDefaultVisuals<public>()<transacts><decides>:void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `PaintColor` | `var PaintColor<public>:?color = external {}` | A custom paint color on the mod box. * If the associated mod box uses default visuals, it becomes a blank box with that paint color. * Setting this value to `fa |
| `Icon` | `var Icon<public>:?texture = external {}` | A custom icon on the mod box. Attempting to return this value will fail unless it's your own texture. * If the associated mod box uses default visuals, it becom |
| `IconColor` | `var IconColor<public>:?color = external {}` | The custom color of the icon on the mod box. This value has no effect if this entry's icon is not set. * Setting this value to `false` removes any custom icon c |
| `IconScale` | `var IconScale<public>:float = external {}` | The scale multiplier of the icon on the mod box, clamped between `0.1` and `2.0`. This value has no effect if this entry's icon is not set. * This value default |

## Functions
| Function | Description (digest) |
| --- | --- |
| [ApplyDefaultVisuals](ApplyDefaultVisuals.md) | Reset visual settings and make the associated mod box use its default non-customized visuals. * Fails if this is a custo |
