# powerup_device.Clear

> 要約: `Agent`からパワーアップ効果を取り除く。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4120}
# Removes the powerup effect from `Agent`.
Clear<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 4120}`（v41.20 以降にアップロードしたプロジェクトで使える）
