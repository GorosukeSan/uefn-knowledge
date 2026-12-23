# teleporter_device.Activate

> Summary: Teleport `Agent` to the target group using this device.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Teleport `Agent` to the target group using this device.
Activate<public>(Agent:agent):void = external {}

@available {MinUploadedAtFNVersion := 4300}
# Teleport `Prop` to the target group using this device.
Activate<public>(Prop:creative_prop):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable → IsEnabled → Teleport(player) → Enable → IsEnabled → Teleport → move back → Activate → move back (distance to the teleporter)` → `dist0=6748.520507 disabled(enabled=0) teleport->dist=6748.520507 enabled(enabled=1) teleport->dist=77.149998 activate->dist=6748.520507 back=6748.520507`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

activate_example := class(creative_device):
    @editable
    Device:teleporter_device = teleporter_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人をターゲットグループへテレポートする。
        Device.Activate(Agent)
```
