# Characters.GetInstigator

> 要約: `InAgent` の `game_action_instigator` インターフェースを返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Returns a `game_action_instigator` interface for `InAgent`.
(InAgent:agent).GetInstigator<native><public>()<transacts>:game_action_instigator
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `agent` の値に対して `X.GetInstigator(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetInstigator → GetInstigatorAgent が同じプレイヤーか` → `back=same`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# agent を、ゲーム内の行動の主（instigator）として表す。
getinstigator_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Instigator := Agent.GetInstigator()
        if (Source := Instigator.GetInstigatorAgent[]):
            Print("instigator から agent に戻せた")
```
