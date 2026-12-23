# teleporter_device.Disable

> Summary: teleporter_device.Disable
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
Disable<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; IsEnabled and whether Teleport moves the player): `Disable → IsEnabled → Teleport(player) → Enable → IsEnabled → Teleport → move back → Activate → move back (distance to the teleporter)` → `dist0=6748.520507 disabled(enabled=0) teleport->dist=6748.520507 enabled(enabled=1) teleport->dist=77.149998 activate->dist=6748.520507 back=6748.520507`
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Read IsEnabled after Enable, Disable and 2 times each (right after and 0.3 seconds later)` → `| start: now=1 later=1 | off: now=0 later=0 | off2: now=0 later=0 | on: now=1 later=1 | on2: now=1 later=1 `

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disable_example := class(creative_device):
    @editable
    Device:teleporter_device = teleporter_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
