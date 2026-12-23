# shooting_range_target_track_device.ActivateTrack

> 要約: 移動トラックをアクティブにする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Activates the movement track.
ActivateTrack<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ActivateTrack` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

activatetrack_example := class(creative_device):
    @editable
    Device:shooting_range_target_track_device = shooting_range_target_track_device{}

    OnBegin<override>()<suspends>:void =
        Device.ActivateTrack()
```
