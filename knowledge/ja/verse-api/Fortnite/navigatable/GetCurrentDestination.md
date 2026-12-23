# navigatable.GetCurrentDestination

> 要約: キャラクターの現在の目的地を`vector3`で返す。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/AI`

## 宣言
```verse
@deprecated {Message := "Use `npc_actions_component.GetCurrentDestination` instead."}
# Return the current destination of the character
GetCurrentDestination<public>()<transacts><decides>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@deprecated {Message := "Use `npc_actions_component.GetCurrentDestination` instead."}`: 非推奨

## 実機での挙動
- 片側だけ確認（v44.00 実機）: 移動の途中（0.5 秒後）に成功した

## 注意点
- 非推奨：`npc_actions_component.GetCurrentDestination`を使う。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Characters }
using { /Fortnite.com/AI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

getcurrentdestination_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            if (Nav := Character.GetNavigatable[]):
                Run(Nav)

    Run(Nav:navigatable):void =
        if (Destination := Nav.GetCurrentDestination[]):
            Print("目的地 X={Destination.X}")
        else:
            Print("移動中ではない")
```
