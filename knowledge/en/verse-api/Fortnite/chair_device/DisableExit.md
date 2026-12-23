# chair_device.DisableExit

> Summary: Prevents any seated `agent` from leaving the Chair manually. While Exit is disabled, call Eject to force them out.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Prevents any seated `agent` from leaving the Chair manually.
# While Exit is disabled, call Eject to force them out.
DisableExit<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 座っている `agent` が手動で降りられないようにする。無効の間は `Eject` で強制的に降ろす。
disableexit_example := class(creative_device):
    @editable
    Target:chair_device = chair_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.DisableExit()
```
