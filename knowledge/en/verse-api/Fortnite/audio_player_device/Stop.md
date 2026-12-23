# audio_player_device.Stop

> Summary: Stops any audio playing from this device for `Agent`. This can only be used when the device is set to be *Heard by Instigator*.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Stops any audio playing from this device for `Agent`. This can only be used when the device is set to be *Heard by Instigator*.
Stop<public>(Agent:agent):void = external {}

# Stops any audio playing from this device.
Stop<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Register(P) → Play(P) → 0.3 seconds → Stop(P) → Hide → Show → Unregister(P) → UnregisterAll → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->

## Notes
- The `Agent` variant works only with the *Heard by Instigator* setting

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Agent` 向けにこのデバイスの音声再生を止める。
stop_example := class(creative_device):
    @editable
    Target:audio_player_device = audio_player_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Stop(Agent)
```
