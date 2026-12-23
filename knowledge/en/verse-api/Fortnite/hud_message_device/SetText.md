# hud_message_device.SetText

> Summary: Sets the *Message* to be displayed when the HUD message is activated. `Text` is clamped to 150 characters.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the *Message* to be displayed when the HUD message is activated. `Text` is clamped to 150 characters.
SetText<public>(Text:message):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetText → Show(player) → 0.5 seconds → Hide → ClearAllMessages` → `no error`
<!-- CHK:BEGIN -->

## Notes
- `Text` is truncated to 150 characters.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

ExampleText<localizes>:message = "ラウンド開始"

# HUDメッセージが起動されたときに表示する*Message*を`message`で設定する。
settext_example := class(creative_device):
    @editable
    Target:hud_message_device = hud_message_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetText(ExampleText)
```
