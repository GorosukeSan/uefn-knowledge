# teleporter_device.IsEnabled

> Summary: teleporter_device.IsEnabled
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
IsEnabled<override>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- v43.12: `IsEnabled → Disable → Enable` → `default=on afterDisable=off`
- v44.00: after `Disable()`, IsEnabled fails and Teleport does not move them; after `Enable()`, it succeeds and Teleport moves them to the teleporter position
<!-- CHK:BEGIN -->
- v44.00: `Read IsEnabled after Enable, Disable and 2 times each (right after and 0.3 seconds later)` → `| start: now=1 later=1 | off: now=0 later=0 | off2: now=0 later=0 | on: now=1 later=1 | on2: now=1 later=1 `
- v44.00: the new state can be read right after Enable / Disable (in the same process). Calling twice in a row changes nothing.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isenabled_example := class(creative_device):
    @editable
    Device:teleporter_device = teleporter_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsEnabled[]):
            Print("テレポーターは有効")
        else:
            Print("テレポーターは無効")
```
