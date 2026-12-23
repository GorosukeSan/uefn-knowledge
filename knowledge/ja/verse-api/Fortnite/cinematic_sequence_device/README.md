# cinematic_sequence_device

> 要約: アニメーション・トランスフォーム・オーディオのトラックを組み合わせたレベルシーケンスを再生するデバイス。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to trigger level sequences that allow coordination of cinematic animation, transformation, and audio tracks.
cinematic_sequence_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the sequence is stopped.
    StoppedEvent<public>:listenable(tuple()) = external {}

    # Plays the sequence. This will only work when the device is set to *Everyone*
    Play<public>():void = external {}

    # Plays the sequence. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
    Play<public>(Agent:agent):void = external {}

    # Plays the sequence in reverse. This will only work when the device is set to *Everyone*
    PlayReverse<public>():void = external {}

    # Plays the sequence in reverse. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
    PlayReverse<public>(Agent:agent):void = external {}

    # Stops the sequence.
    Stop<public>():void = external {}

    # Stops the sequence. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
    Stop<public>(Agent:agent):void = external {}

    # Go to the end and stop the sequence.
    GoToEndAndStop<public>():void = external {}

    # Go to the end and stop the sequence. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
    GoToEndAndStop<public>(Agent:agent):void = external {}

    # Pauses the sequence.
    Pause<public>():void = external {}

    # Pauses the sequence. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
    Pause<public>(Agent:agent):void = external {}

    # Toggles between `Play` and `Stop`.
    TogglePause<public>():void = external {}

    # Toggles between `Play` and `Stop`. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
    TogglePause<public>(Agent:agent):void = external {}

    # Set the playback position (in frames) of the sequence.
    SetPlaybackFrame<public>(PlaybackFrame:int):void = external {}

    # Returns the playback position (in frames) of the sequence.
    GetPlaybackFrame<public>()<transacts>:int = external {}

    # Set the playback position (in time/seconds) of the sequence.
    SetPlaybackTime<public>(PlaybackTime:float):void = external {}

    # Returns the playback position (in time/seconds) of the sequence.
    GetPlaybackTime<public>()<transacts>:float = external {}

    # Set the playback rate of the sequence.
    SetPlayRate<public>(PlayRate:float):void = external {}

    # Returns the playback rate of the sequence.
    GetPlayRate<public>()<transacts>:float = external {}

    # Returns the total length (in seconds) of the sequence.
    GetSequenceLength<public>()<transacts>:float = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `StoppedEvent` | `StoppedEvent<public>:listenable(tuple()) = external {}` | Signaled when the sequence is stopped. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Play](Play.md) | Plays the sequence. This will only work when the device is set to *Everyone* |
| [PlayReverse](PlayReverse.md) | Plays the sequence in reverse. This will only work when the device is set to *Everyone* |
| [Stop](Stop.md) | Stops the sequence. |
| [GoToEndAndStop](GoToEndAndStop.md) | Go to the end and stop the sequence. |
| [Pause](Pause.md) | Pauses the sequence. |
| [TogglePause](TogglePause.md) | Toggles between `Play` and `Stop`. |
| [SetPlaybackFrame](SetPlaybackFrame.md) | Set the playback position (in frames) of the sequence. |
| [GetPlaybackFrame](GetPlaybackFrame.md) | Returns the playback position (in frames) of the sequence. |
| [SetPlaybackTime](SetPlaybackTime.md) | Set the playback position (in time/seconds) of the sequence. |
| [GetPlaybackTime](GetPlaybackTime.md) | Returns the playback position (in time/seconds) of the sequence. |
| [SetPlayRate](SetPlayRate.md) | Set the playback rate of the sequence. |
| [GetPlayRate](GetPlayRate.md) | Returns the playback rate of the sequence. |
| [GetSequenceLength](GetSequenceLength.md) | Returns the total length (in seconds) of the sequence. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `置いたままの長さ・位置・速さ` → `length=0.000000 time=0.000000 frame=0 rate=1.000000`
<!-- CHK:BEGIN -->
