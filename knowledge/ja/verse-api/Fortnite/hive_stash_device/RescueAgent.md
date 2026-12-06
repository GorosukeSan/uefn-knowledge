# hive_stash_device.RescueAgent

> 要約: `Agent`をハイブスタッシュへテレポートする。`ShouldPlayRescuedAnimation`が`true`なら降りるアニメーションを再生する。閉じている場合は、紐づいたスポナーを無視して先に破裂して開く（紐づけは解除されない）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Teleport `Agent` to the hive stash. If `ShouldPlayRescuedAnimation` is `true`, they will play a short animation to get off the hive stash.
# * If the hive stash is closed, it will burst open first, ignoring a linked spawner. This will not clear a linked spawner.
# * Has no effect if `Agent` cannot be teleported for any reason, such as not being in the game anymore.
RescueAgent<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- `Agent`がテレポートできない場合は効果がない。
