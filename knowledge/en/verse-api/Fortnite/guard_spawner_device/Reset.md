# guard_spawner_device.Reset

> Summary: Resets the spawn count allowing spawning of a new batch of guards.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets the spawn count allowing spawning of a new batch of guards.
(/Fortnite.com/Devices/guard_spawner_device:)Reset<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Spawn → Reset → number of GetAgents` → `agentsAfterReset=1`
<!-- CHK:BEGIN -->

## Notes
- After Spawn and then Reset, the GetAgents count was still 1.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# デバイスを初期状態に戻す（出した数の数えなど）。
reset_example := class(creative_device):
    @editable
    Target:guard_spawner_device = guard_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Reset()
```
