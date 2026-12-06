# powerup_device.Pickup

> 要約: このパワーアップを`Agent`に付与する。`Agent`なしのオーバーロードもある。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Grants this powerup to `Agent`.
Pickup<public>(Agent:agent):void = external {}

# Grants this powerup without an agent reference.
# Requires *Apply To* set to *All Players*.
Pickup<public>():void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
