# trick_tile_device.Trigger

> 要約: デバイスをトリガーして、関連付けられたタイルを取り除く。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Triggers the device, removing the associated tile.
Trigger<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }

trigger_example := class(creative_device):
    @editable
    Device:trick_tile_device = trick_tile_device{}

    OnBegin<override>()<suspends>:void =
        # 関連付けられたタイルを取り除く。
        Device.Trigger()
```
