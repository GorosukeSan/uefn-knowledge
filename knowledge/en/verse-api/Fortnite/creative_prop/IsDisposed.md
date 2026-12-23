# creative_prop.IsDisposed

> Summary: Succeeds if this object has been disposed of either via `Dispose()` or through an external system.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if this object has been disposed of either via `Dispose()` or through an external system.
IsDisposed<native><final><public>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Verified (v44.00, in the editor; IsValid, IsDisposed and the other getters agree): on a default `creative_prop{}` not placed in the level, `IsDisposed[]` succeeds and `IsValid[]` fails. Calling `Dispose()` leaves the state the same and causes no error
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# このオブジェクトが `Dispose()` や外部要因で破棄されていれば成功する（`<decides>`）。
isdisposed_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        if (Prop.IsDisposed[]):
            Print("IsDisposed が成功した")
        else:
            Print("IsDisposed が失敗した")
```
