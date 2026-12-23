# hero_chest_device.IsOpen

> Summary: Succeeds if the chest is currently open, fails if it's closed.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if the chest is currently open, fails if it's closed.
IsOpen<public>()<transacts><decides>:void = external {}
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

# チェストが現在開いていれば成功し、閉じていれば失敗する（`<decides>`）。
isopen_example := class(creative_device):
    @editable
    Target:hero_chest_device = hero_chest_device{}

    OnBegin<override>()<suspends>:void =
        if (Target.IsOpen[]):
            Print("IsOpen が成功した")
        else:
            Print("IsOpen が失敗した")
```
