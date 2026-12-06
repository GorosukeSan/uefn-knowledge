# fort_playspace.PlayerRemovedEvent

> 要約: 人間の`player`が`fort_playspace`から退出したときに通知される。退出した`player`を送る`listenable(player)`を返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Playspaces`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Signaled when a human `player` leaves the `fort_playspace`. Returns a subscribable with a payload of the`player` that left the `fort_playspace`.
PlayerRemovedEvent<public>():listenable(player)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
