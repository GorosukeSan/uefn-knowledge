# roly_poly_spawner_device.Enable

> 要約: スポナーを有効にする。有効な間、スポナーは最大1体のアクティブなローリーポリーを維持する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Enable the spawner. While enabled, the spawner maintains at most one active Roly Poly.
Enable<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
