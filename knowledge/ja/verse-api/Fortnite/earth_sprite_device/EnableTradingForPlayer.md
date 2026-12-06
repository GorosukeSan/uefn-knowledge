# earth_sprite_device.EnableTradingForPlayer

> 要約: `Agent` がトレードできるようにし、このスプライトでのトレード回数をリセットする。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Allows a `agent` to trade, and will reset the `agent`'s trade count for this Sprite.
EnableTradingForPlayer<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
