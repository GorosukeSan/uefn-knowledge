# creative_prop.IsValid

> Summary: Succeeds if this object has not been disposed of either via `Dispose()` or through an external system.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if this object has not been disposed of either via `Dispose()` or through an external system.
IsValid<native><override>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Verified (v44.00, in the editor; IsValid, IsDisposed and the other getters agree): on a default `creative_prop{}` not placed in the level, `IsValid[]` fails, `IsDisposed[]` succeeds, `GetMass()` is 0.0, `GetDynamic()` is false, and `GetLinearVelocity()` / `GetAngularVelocity()` are zero. `TeleportTo` fails and `(Rolling Back) TeleportTo error: The specified object has been disposed or is otherwise invalid.` appears in the log (not a runtime error). `GetAnimationController[]` also fails, and a similar error appears in the log
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# このオブジェクトが破棄されていなければ成功する（`<decides>`）。
isvalid_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        if (Prop.IsValid[]):
            Print("IsValid が成功した")
        else:
            Print("IsValid が失敗した")
```
