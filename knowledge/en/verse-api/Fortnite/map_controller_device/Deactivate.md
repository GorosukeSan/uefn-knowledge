# map_controller_device.Deactivate

> Summary: Removes the map controller from the provided `Agent`'s map controller stack. The next highest priority active map controller will be used, or if none exists, the default behavior will be restored.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes the map controller from the provided `Agent`'s map controller stack.
# The next highest priority active map controller will be used, or if none exists, the default behavior will be restored.
Deactivate<public>(Agent:agent):void = external {}

# Removes the map controller from all `agent`s in the experience.
# The next highest priority active map controller will be used, or if none exists, the default behavior will be restored.
Deactivate<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Layer of priority 1 and map_controller_device.Activate(P). IsActiveFor after waiting 0.5 seconds each: layer only → Activate the device → layer -1 → 0 → 100 → Deactivate the device → priority 0 without re-adding the layer` → `layer1 en=1 act=1 | +controller en=1 act=1 | prio-1 en=1 act=0 | prio0 en=1 act=1 | prio100 en=1 act=1 | prio-1,deactivated en=1 act=1`
- Partially verified (v44.00, in the editor): `IsActiveFor for each order of a priority 1 layer (seen by P) and map_controller_device.Activate(P), and a priority -1 layer` → `before=1 afterControllerActivate=1 prio-1=1 prio100=1 afterDeactivate=1`
- Partially verified (v44.00, in the editor): `(Taken again with a placed device) GetCaptureBoxSize → Set(5000), (-10), (0) → read back → restore → Activate(P) → Deactivate(P) → Disable → Enable` → `default=51.200000 set5000=2500.000000 setNeg=25.000000 set0=25.000000`
- Partially verified (v44.00, in the editor): `GetCaptureBoxSize → Set(5000), (-10), (0) → read back → restore → Activate(P) → Deactivate(P) → Disable → Enable` → `default=0.000000 set5000=0.000000 setNeg=0.000000 set0=0.000000`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

deactivate_example := class(creative_device):
    @editable
    Device:map_controller_device = map_controller_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人のスタックから外す。
        Device.Deactivate(Agent)
```
