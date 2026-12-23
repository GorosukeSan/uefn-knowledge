# fort_playspace.ParticipantAddedEvent

> 要約: 参加者の `agent` が `fort_playspace` に参加したときに通知される。参加した `agent` を送る `listenable`。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Playspaces`

## 宣言
```verse
# Signaled when a participant `agent` joins the `fort_playspace`. Returns a subscribable with a payload of the`agent` that entered the `fort_playspace`.
ParticipantAddedEvent<public>():listenable(agent)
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

participantaddedevent_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        GetPlayspace().ParticipantAddedEvent().Subscribe(OnEvent)

    OnEvent(Who:agent):void =
        Print("参加者が増えた")
```
