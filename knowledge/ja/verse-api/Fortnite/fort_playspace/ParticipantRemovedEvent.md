# fort_playspace.ParticipantRemovedEvent

> 要約: 参加者の `agent` が `fort_playspace` から抜けたときに通知される。抜けた `agent` を送る `listenable`。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Playspaces`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Signaled when a participant `agent` leaves the `fort_playspace`. Returns a subscribable with a payload of the`agent` that left the `fort_playspace`.
ParticipantRemovedEvent<public>():listenable(agent)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
