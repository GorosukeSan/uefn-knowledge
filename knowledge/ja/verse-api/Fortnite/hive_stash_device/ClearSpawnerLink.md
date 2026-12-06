# hive_stash_device.ClearSpawnerLink

> 要約: ハイブスタッシュとスポナーデバイスの紐づけを解除する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Clear the link between the hive stash and a spawner device.
ClearSpawnerLink<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
