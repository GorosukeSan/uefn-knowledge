# hud_message_device.Hide

> Summary: Hides the HUD message.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Hides the HUD message.
Hide<public>():void = external {}

@available {MinUploadedAtFNVersion := 3100}
# Hides the currently set HUD *Message* on `Agent`s screen.
# Use this when the device is setup to target specific `agent`s.
Hide<public>(Agent:agent):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 3100}` (usable in projects uploaded with v31.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetText → Show(player) → 0.5 seconds → Hide` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# HUDメッセージを非表示にする。`Agent`を渡すと、そのプレイヤーに対してだけ隠す。
hide_example := class(creative_device):
    @editable
    Target:hud_message_device = hud_message_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Hide()
```
