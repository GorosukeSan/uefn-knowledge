# sentry_device.JoinTeam

> Summary: Sets the sentry to the same team `Agent` is on.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the sentry to the same team `Agent` is on.
JoinTeam<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

jointeam_example := class(creative_device):
    @editable
    Device:sentry_device = sentry_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # セントリーを押した人と同じチームにする。
        Device.JoinTeam(Agent)
```
