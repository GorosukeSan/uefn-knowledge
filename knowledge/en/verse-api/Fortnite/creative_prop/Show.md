# creative_prop.Show

> Summary: Shows the `creative_prop` in the world and enable collisions.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Shows the `creative_prop` in the world and enable collisions.
Show<native><public>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Hide → 0.3 seconds → Show` → `no error valid=1`

## Example
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `creative_prop` をワールドに表示し、衝突を有効にする。
show_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Prop.Show()
```
