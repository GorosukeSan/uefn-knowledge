# creative_device.Show

> Summary: Shows this device in the world.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Shows this device in the world.
Show<native><public>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Hide → 0.2 seconds → Show` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# このデバイスをワールドに表示する。
show_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Self.Show()
```
