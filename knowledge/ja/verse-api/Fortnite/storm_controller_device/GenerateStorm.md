# storm_controller_device.GenerateStorm

> 要約: ストームを生成する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Generates the storm. *Generate Storm On Game Start* must be set to *No* if you choose to use `GenerateStorm`.
GenerateStorm<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 注意点
- `GenerateStorm` を使う場合は、*Generate Storm On Game Start* を *No* にしておく必要がある。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }

generatestorm_example := class(creative_device):
    @editable
    Device:basic_storm_controller_device = basic_storm_controller_device{}

    OnBegin<override>()<suspends>:void =
        # Generate Storm On Game Start を No にしておく。
        Device.GenerateStorm()
```
