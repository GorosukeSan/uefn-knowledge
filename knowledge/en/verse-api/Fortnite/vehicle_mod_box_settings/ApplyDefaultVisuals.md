# vehicle_mod_box_settings.ApplyDefaultVisuals

> Summary: Reset visual settings and make the associated mod box use its default non-customized visuals. * Fails if this is a custom list entry set to `Empty Slot`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Reset visual settings and make the associated mod box use its default non-customized visuals.
# * Fails if this is a custom list entry set to `Empty Slot`.
ApplyDefaultVisuals<public>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ModBoxOverallSettings: set PaintColor and IconScale → ApplyDefaultVisuals[] → read back. Number of ModBoxCustomListSettings` → `default 00 scale=1.000000 | set 00 scale=1.000000 | apply=0 00 scale=1.000000 | customList=0`

## Notes
- Fails if a custom list entry is set to `Empty Slot`.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

applydefaultvisuals_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Settings := Device.ModBoxOverallSettings
        if (Settings.ApplyDefaultVisuals[]):
            Print("既定の見た目に戻した")
        else:
            Print("カスタムリストに空きスロットがあり戻せない")
```
