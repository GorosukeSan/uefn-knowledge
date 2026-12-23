# fort_playspace.PlayerAddedEvent

> 要約: 人間の`player`が`fort_playspace`に参加したときに通知される。参加した`player`を送る`listenable(player)`を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Playspaces`

## 宣言
```verse
# Signaled when a human `player` joins the `fort_playspace`. Returns a subscribable with a payload of the`player` that entered the `fort_playspace`.
PlayerAddedEvent<public>():listenable(player)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `PlayerAdded / PlayerRemoved / ParticipantAdded / ParticipantRemoved を 1 秒購読（誰も出入りしない）` → `events=0`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

playeraddedevent_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        GetPlayspace().PlayerAddedEvent().Subscribe(OnEvent)

    OnEvent(Who:player):void =
        Print("プレイヤーが参加した")
```
