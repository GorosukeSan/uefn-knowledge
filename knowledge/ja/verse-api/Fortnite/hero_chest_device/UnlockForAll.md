# hero_chest_device.UnlockForAll

> 要約: チェストをすべての人に対してアンロックし、既定のロック状態をアンロックにする。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Unlock the chest for everyone, and set this chest's default state to Unlocked.
UnlockForAll<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
