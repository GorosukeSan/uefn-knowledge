# scout_spire_device.Destroy

> 要約: スパイアの体力を 0 にして破壊する。スポーンされていないか、すでに破壊されている場合は何もしない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Sets the Spire's health to zero, destroying it.
# *  Does nothing if the Spire has not spawned or is already destroyed.
Destroy<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
