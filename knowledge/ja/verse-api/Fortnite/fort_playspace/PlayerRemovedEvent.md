# fort_playspace.PlayerRemovedEvent

> 要約: 人間の`player`が`fort_playspace`から退出したときに通知される。退出した`player`を送る`listenable(player)`を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Playspaces`

## 宣言
```verse
# Signaled when a human `player` leaves the `fort_playspace`. Returns a subscribable with a payload of the`player` that left the `fort_playspace`.
PlayerRemovedEvent<public>():listenable(player)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `PlayerAdded / PlayerRemoved / ParticipantAdded / ParticipantRemoved を 1 秒購読（誰も出入りしない）` → `events=0`（購読と Cancel はエラーにならない）

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

playerremovedevent_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        GetPlayspace().PlayerRemovedEvent().Subscribe(OnEvent)

    OnEvent(Who:player):void =
        Print("プレイヤーが抜けた")
```
