# scout_spire_device.Enable

> 要約: デバイスを有効にして、`Activation Distance` 内にプレイヤーが入るとスパイアが起動するようにする。破壊済みか、すでに有効の場合は何もしない。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Enable the device, causing the Spire to become activated when players are within the `Activation Distance`.
# * Does nothing if the Spire is destroyed or already enabled.
Enable<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

enable_example := class(creative_device):
    @editable
    Device:scout_spire_device = scout_spire_device{}

    OnBegin<override>()<suspends>:void =
        Device.Enable()
```
