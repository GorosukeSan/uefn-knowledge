# overlord_spire_device.Disable

> 要約: デバイスを無効にし、スパイアを停止して行動と攻撃を止める。`Activation Distance`内にプレイヤーが来ても起動しなくなる。すでに破壊済み、または無効の場合は何もしない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disable the device which causes the Spire to become deactivated, stopping the behaviors and attacks, as well as preventing activation when players are within the `Activation Distance`.
# * Does nothing if the Spire is destroyed or already disabled.
Disable<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Disable → 状態` → `afterDisable: spawned=1 activated=0 destroyed=0 enabled=0 health=3000.000000/3000.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disable_example := class(creative_device):
    @editable
    Device:overlord_spire_device = overlord_spire_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
