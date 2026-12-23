# color_changing_tiles_device.SetTeam

> Summary: Sets the color of the tile to `Agent`'s team color.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the color of the tile to `Agent`'s team color.
(/Fortnite.com/Devices/color_changing_tiles_device:)SetTeam<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `SetTeam(P) → Hide → Show → Reset → Disable → Enable` → `no error`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# タイルの色を `Agent` のチームカラーにする。
setteam_example := class(creative_device):
    @editable
    Target:color_changing_tiles_device = color_changing_tiles_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetTeam(Agent)
```
