# earth_sprite_device.DisableItemGranting

> 要約: アイテムを付与する機能を無効にする。操作や武器の消費は引き続きできる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Disable the device's ability to grant items. Can still interact and consume weapons.
DisableItemGranting<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
