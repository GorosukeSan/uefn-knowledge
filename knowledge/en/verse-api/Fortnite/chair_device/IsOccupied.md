# chair_device.IsOccupied

> Summary: Succeeds if the chair is currently occupied.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if the chair is currently occupied.
IsOccupied<public>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# チェアに誰かが座っていれば成功する（`<decides>`）。
isoccupied_example := class(creative_device):
    @editable
    Target:chair_device = chair_device{}

    OnBegin<override>()<suspends>:void =
        if (Target.IsOccupied[]):
            Print("IsOccupied が成功した")
        else:
            Print("IsOccupied が失敗した")
```
