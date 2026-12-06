# fort_playspace.ParticipantAddedEvent

> 要約: 参加者の `agent` が `fort_playspace` に参加したときに通知される。参加した `agent` を送る `listenable`。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Playspaces`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Signaled when a participant `agent` joins the `fort_playspace`. Returns a subscribable with a payload of the`agent` that entered the `fort_playspace`.
ParticipantAddedEvent<public>():listenable(agent)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
