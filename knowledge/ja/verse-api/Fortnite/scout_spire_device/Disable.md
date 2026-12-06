# scout_spire_device.Disable

> 要約: デバイスを無効にしてスパイアを非アクティブにし、挙動と攻撃を止め、`Activation Distance` 内にプレイヤーが入っても起動しないようにする。破壊済みか、すでに無効の場合は何もしない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Disable the device which causes the Spire to become deactivated, stopping the behaviors and attacks, as well as preventing activation when players are within the `Activation Distance`.
# * Does nothing if the Spire is destroyed or already disabled.
Disable<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
