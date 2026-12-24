# map_controller_device.Activate

> Summary: Adds the map controller to the provided `Agent`'s map controller stack. If multiple map controllers are active for an `agent`, the one with the highest *Map Priority* is used.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Adds the map controller to the provided `Agent`'s map controller stack.
# If multiple map controllers are active for an `agent`, the one with the highest *Map Priority* is used.
Activate<public>(Agent:agent):void = external {}

# Adds the map controller to all `agent`s in the experience.
# If multiple map controllers are active for an `agent`, the one with the highest *Map Priority* is used.
Activate<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- v44.00: `Layer of priority 1 and map_controller_device.Activate(P). IsActiveFor after waiting 0.5 seconds each: layer only → Activate the device → layer -1 → 0 → 100 → Deactivate the device → priority 0 without re-adding the layer` → `layer1 en=1 act=1 | +controller en=1 act=1 | prio-1 en=1 act=0 | prio0 en=1 act=1 | prio100 en=1 act=1 | prio-1,deactivated en=1 act=1`
- v44.00: `IsActiveFor for each order of a priority 1 layer (seen by P) and map_controller_device.Activate(P), and a priority -1 layer` → `before=1 afterControllerActivate=1 prio-1=1 prio100=1 afterDeactivate=1`
- v44.00: `(Taken again with a placed device) GetCaptureBoxSize → Set(5000), (-10), (0) → read back → restore → Activate(P) → Deactivate(P) → Disable → Enable` → `default=51.200000 set5000=2500.000000 setNeg=25.000000 set0=25.000000`
- v44.00: `GetCaptureBoxSize → Set(5000), (-10), (0) → read back → restore → Activate(P) → Deactivate(P) → Disable → Enable` → `default=0.000000 set5000=0.000000 setNeg=0.000000 set0=0.000000`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

activate_example := class(creative_device):
    @editable
    Device:map_controller_device = map_controller_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # Adds to the map controller stack of whoever pressed it.
        Device.Activate(Agent)
```
