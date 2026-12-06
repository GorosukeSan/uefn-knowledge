# video_player_device

> 要約: 厳選された動画をゲーム内スクリーンやプレイヤーの HUD に表示するデバイス。`StreamStartedEvent` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to display curated videos onto in-game screens or player HUDs.
video_player_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `StreamStartedEvent` | `StreamStartedEvent<public>:listenable(agent) = external {}` | Signaled when this device becomes the controlling streaming device for the `agent`. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [EnableCollision](EnableCollision.md) | Enables collision checks on this device. |
| [DisableCollision](DisableCollision.md) | Disables collision checks on this device. |
| [EnterFullScreen](EnterFullScreen.md) | Transitions to fullscreen for `Agent`. |
| [ExitFullScreen](ExitFullScreen.md) | Transitions to fullscreen for `Agent`. |
| [HidePIP](HidePIP.md) | Hides the picture-in-picture video from `Agent`. |
| [MakePIPDefaultSize](MakePIPDefaultSize.md) | Transitions the picture-in-picture video to the default size for `Agent`. |
| [MakePIPFullScreen](MakePIPFullScreen.md) | Transitions the picture-in-picture video to full screen for `Agent`. |
| [EndForAll](EndForAll.md) | Turns off all streaming devices of this type on the island. |
| [Restart](Restart.md) | Restart the stream from the beginning. |
| [Seek](Seek.md) | Seeks to the *Triggered Seek Time*. Caution: The stream will pause while the video buffers when seeking. |
| [TakeControl](TakeControl.md) | Stops the currently playing stream and starts the custom stream with the audio only playing from this device. *Stream Pr |
| [ReleaseControl](ReleaseControl.md) | If any streaming device has forced control of the stream, this will release it and play the highest priority stream in l |
