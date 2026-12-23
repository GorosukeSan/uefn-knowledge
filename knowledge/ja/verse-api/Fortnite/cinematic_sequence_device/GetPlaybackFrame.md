# cinematic_sequence_device.GetPlaybackFrame

> 要約: シーケンスの再生位置をフレーム数で返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the playback position (in frames) of the sequence.
GetPlaybackFrame<public>()<transacts>:int = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetPlaybackFrame` → `0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# シーケンスの再生位置をフレーム数で返す。
getplaybackframe_example := class(creative_device):
    @editable
    Target:cinematic_sequence_device = cinematic_sequence_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetPlaybackFrame()
        Print("GetPlaybackFrame の値: {Value}")
```
