# lock_device.ToggleLocked

> 要約: ロックとアンロックを切り替える。`Agent`は操作の実行者。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Toggles between `Lock` and `Unlock`. `Agent` is the instigator of the action.
ToggleLocked<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
