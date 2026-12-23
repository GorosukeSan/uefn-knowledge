# shooting_range_target_track_device.DisableTrackMovement

> 要約: トラック上の移動を無効にし、再び有効にするまで移動が起きないようにする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disables movement on the track. This prevents any movement from occurring, until track movement is enabled again.
DisableTrackMovement<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `DisableTrackMovement → EnableTrackMovement` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disabletrackmovement_example := class(creative_device):
    @editable
    Device:shooting_range_target_track_device = shooting_range_target_track_device{}

    OnBegin<override>()<suspends>:void =
        Device.DisableTrackMovement()
```
