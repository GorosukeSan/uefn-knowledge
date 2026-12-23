# creative_prop.Hide

> Summary: Hides the `creative_prop` in the world and disable collisions.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Hides the `creative_prop` in the world and disable collisions.
Hide<native><public>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Hide → 0.3 seconds → Show` → `no error valid=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `creative_prop` をワールドで隠し、衝突を無効にする。
hide_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Prop.Hide()
```
