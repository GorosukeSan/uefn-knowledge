# FortPlayerUtilities.GetSpectators

> 要約: `InAgent` を観戦している `agent` の配列を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/FortPlayerUtilities`

## 宣言
```verse
# Returns an `[]agent`s currently spectating `InAgent`.
(InAgent:agent).GetSpectators<native><public>()<transacts>:[]agent
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `agent` の値に対して `X.GetSpectators(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `1 人だけで生きているとき: GetSpectatedAgent[]・GetSpectators()・GetPlayersSpectating()` → `spectated=fail spectators=0 playersSpectating=0`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/FortPlayerUtilities }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# agent を観戦している人の一覧を返す。
getspectators_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Spectators := Agent.GetSpectators()
        Print("観戦者: {Spectators.Length} 人")
```
