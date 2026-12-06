# billboard_device.SetShowBorder

> 要約: デバイスの枠メッシュの表示を設定する。デバイスの衝突を有効にするかどうかも決まる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Sets the visibility of the device border mesh. This also determines whether the device collision is enabled.
SetShowBorder<public>(Show:logic):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
