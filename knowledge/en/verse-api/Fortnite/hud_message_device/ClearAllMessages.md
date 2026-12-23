# hud_message_device.ClearAllMessages

> Summary: Clears all queued *Messages* from all players that are affected by this HUD Message Device.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Clears all queued *Messages* from all players that are affected by this HUD Message Device.
ClearAllMessages<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Show(player) → ClearAllMessages` → `no error`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# このHUDメッセージデバイスの対象となるすべてのプレイヤーについて、キューに溜まった*Messages*を消去する。
clearallmessages_example := class(creative_device):
    @editable
    Target:hud_message_device = hud_message_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.ClearAllMessages()
```
