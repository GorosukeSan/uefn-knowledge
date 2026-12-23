# hero_chest_device.UnlockForAll

> Summary: Unlock the chest for everyone, and set this chest's default state to Unlocked.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Unlock the chest for everyone, and set this chest's default state to Unlocked.
UnlockForAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# チェストをすべての人に対してアンロックし、既定のロック状態をアンロックにする。
unlockforall_example := class(creative_device):
    @editable
    Target:hero_chest_device = hero_chest_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.UnlockForAll()
```
