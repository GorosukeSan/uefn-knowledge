# teleporter_device.Teleport

> Summary: Teleport `Agent` to this device.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Teleport `Agent` to this device.
Teleport<public>(Agent:agent):void = external {}

@available {MinUploadedAtFNVersion := 4300}
# Teleport `Prop` to this device.
Teleport<public>(Prop:creative_prop):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior in the editor
- Partially verified (v43.12, in the editor): `Teleport the player → movement and distance from the device` → `moved=1952.908582 distToDevice=77.149998`
- Verified (v44.00, in the editor; IsEnabled and whether Teleport moves the player): for a player 6748.5 from the teleporter, `Teleport` while disabled → distance unchanged (no movement), `Teleport` after Enable → distance 77.15 (moved to the teleporter position). It did not move with `Activate` (no destination link)
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

teleport_example := class(creative_device):
    @editable
    Device:teleporter_device = teleporter_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人をこのテレポーターの位置へ送る。
        Device.Teleport(Agent)
```
