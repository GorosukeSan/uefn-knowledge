# FortPlayerUtilities.GetPlayersSpectating

> 要約: `InPlayer` を観戦している `player` の配列を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/FortPlayerUtilities`

## 宣言
```verse
# Returns an `[]player`s currently spectating `InPlayer`.
(InPlayer:player).GetPlayersSpectating<native><public>()<transacts>:[]player
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `player` の値に対して `X.GetPlayersSpectating(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `1 人だけで生きているとき: GetSpectatedAgent[]・GetSpectators()・GetPlayersSpectating()` → `spectated=fail spectators=0 playersSpectating=0`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/FortPlayerUtilities }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# プレイヤーを観戦している人の一覧を返す。
getplayersspectating_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            Spectators := Player.GetPlayersSpectating()
            Print("観戦者: {Spectators.Length} 人")
```
