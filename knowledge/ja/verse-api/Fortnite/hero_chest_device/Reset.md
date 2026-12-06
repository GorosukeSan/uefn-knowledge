# hero_chest_device.Reset

> 要約: チェストを閉じ、中身を再抽選し、すべての人に対して既定のロック状態に戻す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Close the chest, refresh its loot, and set the chest to its default locked state for everyone.
# * The default locked state is initialized by the *Start Locked* user option and is overridden by *LockForAll* and *UnlockForAll*.
(/Fortnite.com/Devices/hero_chest_device:)Reset<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
