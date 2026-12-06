# cinematic_sequence_device

> 要約: アニメーション・トランスフォーム・オーディオのトラックを組み合わせたレベルシーケンスを再生するデバイス。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to trigger level sequences that allow coordination of cinematic animation, transformation, and audio tracks.
cinematic_sequence_device<public> := class<concrete><final>(creative_device_base):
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
