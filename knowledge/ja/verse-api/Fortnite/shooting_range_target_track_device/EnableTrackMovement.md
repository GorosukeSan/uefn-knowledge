# shooting_range_target_track_device.EnableTrackMovement

> 要約: トラック上の移動を有効にする。ターゲットの移動自体は開始しない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Enables movement on the track. This does not start the target moving, it only enables movement.
EnableTrackMovement<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `EnableTrackMovement → ActivateTrack → DeactivateTrack` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

enabletrackmovement_example := class(creative_device):
    @editable
    Device:shooting_range_target_track_device = shooting_range_target_track_device{}

    OnBegin<override>()<suspends>:void =
        # 移動を有効にしても動き出さないので、MoveToEnd で動かす。
        Device.EnableTrackMovement()
        Device.MoveToEnd()
```
