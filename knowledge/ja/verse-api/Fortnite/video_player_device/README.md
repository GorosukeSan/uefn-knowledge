# video_player_device

> 要約: 厳選された動画をゲーム内スクリーンやプレイヤーの HUD に表示するデバイス。`StreamStartedEvent` を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to display curated videos onto in-game screens or player HUDs.
video_player_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device becomes the controlling streaming device for the `agent`.
    StreamStartedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Enables collision checks on this device.
    EnableCollision<public>():void = external {}

    # Disables collision checks on this device.
    DisableCollision<public>():void = external {}

    # Transitions to fullscreen for `Agent`.
    EnterFullScreen<public>(Agent:agent):void = external {}

    # Transitions to fullscreen for `Agent`.
    ExitFullScreen<public>(Agent:agent):void = external {}

    # Hides the picture-in-picture video from `Agent`.
    HidePIP<public>(Agent:agent):void = external {}

    # Transitions the picture-in-picture video to the default size for `Agent`.
    MakePIPDefaultSize<public>(Agent:agent):void = external {}

    # Transitions the picture-in-picture video to full screen for `Agent`.
    MakePIPFullScreen<public>(Agent:agent):void = external {}

    # Turns off all streaming devices of this type on the island.
    EndForAll<public>():void = external {}

    # Restart the stream from the beginning.
    Restart<public>():void = external {}

    # Seeks to the *Triggered Seek Time*. Caution: The stream will pause while the video buffers when seeking.
    Seek<public>():void = external {}

    # Stops the currently playing stream and starts the custom stream with the audio only playing from this device. *Stream Priority* will not work until control is released.
    TakeControl<public>():void = external {}

    # If any streaming device has forced control of the stream, this will release it and play the highest priority stream in line.
    ReleaseControl<public>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `StreamStartedEvent` | `StreamStartedEvent<public>:listenable(agent) = external {}` | この device が `agent` の配信を制御する device になったときに通知する。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `EnableCollision` | このデバイスのコリジョン判定を有効にする。 |
| `DisableCollision` | このデバイスのコリジョン判定を無効にする。 |
| `EnterFullScreen` | `Agent` の画面をフルスクリーンへ切り替える。 |
| `ExitFullScreen` | `Agent` の画面をフルスクリーンから戻す。 |
| `HidePIP` | `Agent` からピクチャー・イン・ピクチャーの映像を非表示にする。 |
| `MakePIPDefaultSize` | `Agent` のピクチャー・イン・ピクチャーの映像を既定のサイズに戻す。 |
| `MakePIPFullScreen` | `Agent` のピクチャー・イン・ピクチャーの映像をフルスクリーンにする。 |
| `EndForAll` | アイランド上のこの種類のストリーミングデバイスをすべてオフにする。 |
| `Restart` | ストリームを最初から再生し直す。 |
| [Seek](Seek.md) | *Triggered Seek Time* へシークする。 |
| [TakeControl](TakeControl.md) | 再生中のストリームを止め、このデバイスのカスタムストリームを（音声のみ）再生する。 |
| `ReleaseControl` | ストリームの制御を強制的に握っているストリーミングデバイスがあれば、それを解放し、待機中で最も優先度の高いストリームを再生する。 |
