# vehicle_mod_box_settings

> Summary: Settings that change the color and icon of the boxes that hold vehicle mods.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
This type is for changing the look of the boxes from a [vehicle_mod_box_spawner_device](../vehicle_mod_box_spawner_device/README.md) from Verse. You do not create one yourself. You take the one the device holds and change it.

| Boxes to change | Where to get it |
| --- | --- |
| Every box from the device | `ModBoxOverallSettings` |
| One entry of the custom list | `ModBoxCustomListSettings[index]` (0 is the first) |

However, when `PaintColor` and `IconScale` of `ModBoxOverallSettings` were set in a v44.00 session, reading them right afterwards still returned the old values, and the `ApplyDefaultVisuals` call that followed failed. It is more reliable to choose the color and icon in the Details panel and, to change the look during the game, switch between devices as in the next example.

## How to use it
This example swaps the boxes on a course for gold ones during bonus time. The color is set in the Details panel, and Verse switches which devices spawn boxes.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

bonus_box_device := class(creative_device):

    # The usual boxes
    @editable
    NormalSpawners:[]vehicle_mod_box_spawner_device = array{}

    # Boxes painted gold for bonus time
    @editable
    BonusSpawners:[]vehicle_mod_box_spawner_device = array{}

    # Seconds until bonus time starts
    @editable
    SecondsUntilBonus:float = 120.0

    @editable
    BonusSeconds:float = 30.0

    OnBegin<override>()<suspends>:void =
        Sleep(SecondsUntilBonus)
        SwitchBoxes(NormalSpawners, BonusSpawners)
        Sleep(BonusSeconds)
        SwitchBoxes(BonusSpawners, NormalSpawners)

    SwitchBoxes(OldSpawners:[]vehicle_mod_box_spawner_device, NewSpawners:[]vehicle_mod_box_spawner_device):void =
        for (Spawner : OldSpawners):
            # DespawnBox only works while enabled, so call it first
            Spawner.DespawnBox()
            Spawner.Disable()
        for (Spawner : NewSpawners):
            Spawner.Enable()
            Spawner.SpawnBox()
```

Change three settings in the Details panel of the devices in `BonusSpawners`.

- Set *Overall Visual Style* to *Custom (Paint Only)*
- Set *Paint Color* to gold
- Turn off the setting that enables the device at game start. If you leave it on, the gold boxes are there from the beginning

Because these are separate devices, you can also give the bonus boxes stronger mods, not just another color.

### Changing the look of one entry in the list
When *Possible Mods* is set to *Custom List*, the Details panel has a visual style for each mod, where you choose its color and icon. This is also the only case where `ModBoxCustomListSettings` has entries. Otherwise the array is empty.

## Behavior and notes
According to the digest, the values work as follows.

- Setting `PaintColor` or `Icon` on a box with the default look removes the original design and leaves a blank box with that color or icon.
- `IconColor` and `IconScale` only work while `Icon` is set. `IconScale` is kept between 0.1 and 2.0.
- `PaintColor`, `Icon` and `IconColor` are `option` values. Set one to `false` to remove just that one.
- You can only read `Icon` back when it is your own texture.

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
| Field | Type | Description |
| --- | --- | --- |
| `PaintColor` | `var ?color` | The color of the box. `false` leaves it unpainted. |
| `Icon` | `var ?texture` | The icon on the box. `false` removes it. |
| `IconColor` | `var ?color` | The color of the icon. `false` removes the custom color. |
| `IconScale` | `var float` | The size multiplier of the icon (0.1 to 2.0). `1.0` by default. |

## Functions
| Function | Description |
| --- | --- |
| `ApplyDefaultVisuals` | Clears the visual settings and returns to the default box. Fails for a custom list entry set to *Empty Slot*. |

## Related
- [vehicle_mod_box_spawner_device](../vehicle_mod_box_spawner_device/README.md)
