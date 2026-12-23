# vfx_creator_device.TogglePause

> Summary: Pauses the effect if the effect is running. If the effect is paused, unpauses the effect. Pausing an effect causes the effect to freeze in place.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Pauses the effect if the effect is running. If the effect is paused, unpauses the effect. Pausing an effect causes the effect to freeze in place.
TogglePause<public>():void = external {}

# Pauses the effect at `Agent`'s locations if it is playing, or resumes the effect if it is paused.
# When paused the effect freezes in place.
TogglePause<public>(Agent:agent):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Begin → TogglePause() ×2 → TogglePause(P) ×2 → End` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

togglepause_example := class(creative_device):
    @editable
    Device:vfx_creator_device = vfx_creator_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 再生中なら一時停止、停止中なら再開する。
        Device.TogglePause(Agent)
```
