# hero_chest_device.IsLocked

> Summary: Succeeds if the chest is locked for `Agent`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Succeeds if the chest is locked for `Agent`.
IsLocked<public>(Agent:agent)<transacts><decides>:void = external {}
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

# チェストが`Agent`に対してロックされていれば成功する（`<decides>`）。
islocked_example := class(creative_device):
    @editable
    Target:hero_chest_device = hero_chest_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Target.IsLocked[Agent]):
            Print("IsLocked が成功した")
        else:
            Print("IsLocked が失敗した")
```
