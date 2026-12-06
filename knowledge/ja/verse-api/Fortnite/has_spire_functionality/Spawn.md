# has_spire_functionality.Spawn

> 要約: スパイアをスポーンさせ、表示してコリジョンを有効にする。すでにスポーン済み、または破壊済みの場合は何もしない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Spawns the Spire, causing it to become visible and enabling collision
# *  Does nothing if the Spire is already spawned or destroyed
Spawn<public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
