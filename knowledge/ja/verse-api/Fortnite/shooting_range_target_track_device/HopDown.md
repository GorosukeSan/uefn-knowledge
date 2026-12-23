# shooting_range_target_track_device.HopDown

> 要約: トラックに取り付けられたアクティブな（直立している）ターゲットを少し下げて、当てにくくする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Moves an active (standing upright) target attached to the track down slightly, in an effort to make it harder to hit
HopDown<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `HopUp → イベントを購読して HopDown` → `hopUp=0 hopDown=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hopdown_example := class(creative_device):
    @editable
    Device:shooting_range_target_track_device = shooting_range_target_track_device{}

    OnBegin<override>()<suspends>:void =
        Device.HopDown()
```
