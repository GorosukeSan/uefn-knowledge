# navigatable.SetMovementSpeedMultiplier

> 要約: 移動速度に倍率をかける。`Multiplier`は0.5から2の範囲に収められる。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@deprecated {Message := "Use `npc_actions_component.MovementSpeedMultiplier` instead."}
# Apply a multiplier on the movement speed (Multiplier is clamped between 0.5 and 2)
SetMovementSpeedMultiplier<public>(Multiplier:float):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@deprecated {Message := "Use `npc_actions_component.MovementSpeedMultiplier` instead."}`: 非推奨

## 注意点
- 非推奨：`npc_actions_component.MovementSpeedMultiplier`を使う。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Characters }
using { /Fortnite.com/AI }
using { /UnrealEngine.com/Temporary/SpatialMath }

setmovementspeedmultiplier_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            if (Nav := Character.GetNavigatable[]):
                Run(Nav)

    Run(Nav:navigatable):void =
        Nav.SetMovementSpeedMultiplier(1.5)
```
