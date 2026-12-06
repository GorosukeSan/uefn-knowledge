# skilled_interaction_device.ClearQueue

> 要約: キュー内のすべての `agent` を消去し、キューに残っていたプレイヤーの配列を返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Clears the queue of all `agent`(s).
# Returns an array of all the players that were still in the queue.
ClearQueue<public>():[]agent = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
