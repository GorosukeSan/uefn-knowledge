# cinematic_sequence_device.SetPlaybackTime

> 要約: シーケンスの再生位置を秒で設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Set the playback position (in time/seconds) of the sequence.
SetPlaybackTime<public>(PlaybackTime:float):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetPlaybackTime(0.5) / (9999) → 位置` → `set0.5: time=NaN frame=0 rate=1.000000 | set9999 -> NaN (length=0.000000)`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# シーケンスの再生位置を秒で設定する。
setplaybacktime_example := class(creative_device):
    @editable
    Target:cinematic_sequence_device = cinematic_sequence_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetPlaybackTime(2.0)
```
