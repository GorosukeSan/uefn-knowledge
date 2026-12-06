# nitro_barrel_spawner_device.Enable

> 要約: デバイスを有効にしバレルを表示する。無効だった場合は、有効にすると新しいバレルがスポーンする。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Enables and shows the barrel.Enabling the device when it's disabled will spawn a new barrel.
Enable<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
