# navigatable.Wait

> 要約: 指定した時間（`?Duration`）だけ待機する（`<suspends>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@deprecated {Message := "Use `npc_actions_component.Idle` instead."}
# Wait for a specific duration
Wait<public>(?Duration:float = external {})<suspends>:void
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- `@deprecated {Message := "Use `npc_actions_component.Idle` instead."}`: 非推奨

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Wait(?Duration := 0.5)` は 0.50 秒で返った

## 注意点
- 非推奨：`npc_actions_component.Idle`を使う。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Characters }
using { /Fortnite.com/AI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

wait_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            if (Nav := Character.GetNavigatable[]):
                spawn{Run(Nav)}

    Run(Nav:navigatable)<suspends>:void =
        Nav.Wait(?Duration := 2.0)
        Print("2 秒待った")
```
