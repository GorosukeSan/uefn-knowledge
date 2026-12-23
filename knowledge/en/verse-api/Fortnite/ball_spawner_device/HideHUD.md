# ball_spawner_device.HideHUD

> Summary: Hides the floating HUD Icons from players, if these have been configured by the device.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Hides the floating HUD Icons from players, if these have been configured by the device.
HideHUD<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# デバイスで設定されている場合、浮遊するHUDアイコンをプレイヤーから隠す。
hidehud_example := class(creative_device):
    @editable
    Target:ball_spawner_device = ball_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.HideHUD()
```
