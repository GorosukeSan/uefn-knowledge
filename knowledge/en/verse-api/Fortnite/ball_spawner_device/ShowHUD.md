# ball_spawner_device.ShowHUD

> Summary: Shows the floating HUD Icons to players, if these have been configured by the device.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Shows the floating HUD Icons to players, if these have been configured by the device.
ShowHUD<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# デバイスで設定されている場合、浮遊するHUDアイコンをプレイヤーに表示する。
showhud_example := class(creative_device):
    @editable
    Target:ball_spawner_device = ball_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.ShowHUD()
```
