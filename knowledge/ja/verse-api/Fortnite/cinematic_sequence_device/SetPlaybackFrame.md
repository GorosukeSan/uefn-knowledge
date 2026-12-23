# cinematic_sequence_device.SetPlaybackFrame

> 要約: シーケンスの再生位置をフレーム数で設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Set the playback position (in frames) of the sequence.
SetPlaybackFrame<public>(PlaybackFrame:int):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetPlaybackFrame(30) → フレームと秒` → `set30: time=NaN frame=0 rate=1.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# シーケンスの再生位置をフレーム数で設定する。
setplaybackframe_example := class(creative_device):
    @editable
    Target:cinematic_sequence_device = cinematic_sequence_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetPlaybackFrame(30)
```
