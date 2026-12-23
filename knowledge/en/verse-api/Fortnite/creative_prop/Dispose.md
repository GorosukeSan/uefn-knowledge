# creative_prop.Dispose

> Summary: Destroys the `creative_prop` and remove it from the island.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Destroys the `creative_prop` and remove it from the island.
Dispose<native><override>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; both IsValid and IsDisposed): `IsValid, IsDisposed → Dispose → IsValid, IsDisposed 0.1 s later` → `before valid=1 disposed=0 | after valid=0 disposed=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `creative_prop` を破棄し、島から取り除く。
dispose_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Prop.Dispose()
```
