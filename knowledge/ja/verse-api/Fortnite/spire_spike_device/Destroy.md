# spire_spike_device.Destroy

> 要約: スパイアスパイクを破壊する。ルートをドロップする。`Instigator` は破壊の発信元（`?agent`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Destroy the Spire Spike. Will cause the Spire Spike to drop its loot.
Destroy<public>(Instigator:?agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
