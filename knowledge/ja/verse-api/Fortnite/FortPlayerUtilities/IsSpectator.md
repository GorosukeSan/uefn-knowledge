# FortPlayerUtilities.IsSpectator

> 要約: `InAgent` が体験を観戦していれば成功し、そうでなければ失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/FortPlayerUtilities`

## 宣言
```verse
# Succeeds if `InAgent` is spectating the experience. Fails otherwise.
(InAgent:agent).IsSpectator<native><public>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `agent` の値に対して `X.IsSpectator(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `普通に遊んでいるプレイヤーで IsSpectator / GetSpectators / GetPlayersSpectating / GetSpectatedAgent` → `isSpectator=f spectators=0 spectating=0 spectated=fail`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/FortPlayerUtilities }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# agent が観戦者かどうかを調べる。
isspectator_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Agent.IsSpectator[]):
            Print("観戦者")
        else:
            Print("参加者")
```
