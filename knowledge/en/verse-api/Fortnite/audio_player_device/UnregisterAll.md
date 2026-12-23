# audio_player_device.UnregisterAll

> Summary: Removes all previously registered `agent`s as valid targets to play audio from when activated.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Removes all previously registered `agent`s as valid targets to play audio from when activated.
UnregisterAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Register(P) → Play(P) → 0.3 seconds → Stop(P) → Hide → Show → Unregister(P) → UnregisterAll → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 登録済みの `agent` をすべて音声再生の対象から外す。
unregisterall_example := class(creative_device):
    @editable
    Target:audio_player_device = audio_player_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.UnregisterAll()
```
