# video_player_device

> 要約: Fortniteに用意された動画を、島に置いたスクリーンやプレイヤーの画面に流すデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
ライブ会場の大画面や、画面の隅に出すピクチャー・イン・ピクチャー（PIP）で動画を見せたいときに使います。自分で作った場面を見せるなら、[cinematic_sequence_device](../cinematic_sequence_device/README.md)です。

## 使い方
席のボタンを押した人だけ全画面で見せて、もう一度押すと戻します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

theater_button_device := class(creative_device):

    @editable
    SeatButton:button_device = button_device{}

    @editable
    Screen:video_player_device = video_player_device{}

    # いま全画面で見ている人
    var IsWatching:[agent]logic = map{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{SeatButton.InteractedWithEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        WasWatching := IsWatching[Agent] or false
        if (WasWatching?):
            Screen.ExitFullScreen(Agent)
        else:
            Screen.EnterFullScreen(Agent)
        if (set IsWatching[Agent] = logic{not WasWatching?}) {}
```

見せ方は人ごとに変えられます。全画面は`EnterFullScreen`と`ExitFullScreen`、PIPは`MakePIPFullScreen`・`MakePIPDefaultSize`・`HidePIP`です。digestの`ExitFullScreen`の説明は`EnterFullScreen`と同じ文ですが、名前のとおり、全画面を終える関数です。

再生の位置を、人ごとに変える関数はありません。`Restart`で頭に戻し、`Seek`で詳細パネルの「起動したシーク時間」（*Triggered Seek Time*）の位置へ飛びます。`Seek`の後は、読み込みの間だけ映像が止まります。音や演出と時間を合わせている場面では、途中で飛ばさない方が安全です。

### 動画デバイスが2つ以上あるとき
流れるのは、「配信優先度」（*Stream Priority*）がいちばん高いデバイスの動画です。順番に関係なく割り込ませるのが`TakeControl`で、音はこのデバイスからだけ出ます。`ReleaseControl`を呼ぶまで優先度は働かないので、割り込みが終わったら必ず返します。

どのデバイスの動画に切り替わったかは、人ごとに`StreamStartedEvent`で届きます。島の動画をまとめて止めるときは`EndForAll`です。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `StreamStartedEvent` | `listenable(agent)` | その人に流れる動画が、このデバイスのものになったときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。 |
| `EnableCollision` | スクリーンの当たり判定を付ける。 |
| `DisableCollision` | スクリーンの当たり判定を消す。 |
| `EnterFullScreen` | 渡した人の画面を、動画の全画面にする。 |
| `ExitFullScreen` | 渡した人の全画面を終える。 |
| `HidePIP` | 渡した人のPIPを隠す。 |
| `MakePIPDefaultSize` | 渡した人のPIPを、元の大きさにする。 |
| `MakePIPFullScreen` | 渡した人のPIPを、全画面にする。 |
| `EndForAll` | 島にある動画デバイスをすべて止める。 |
| `Restart` | 動画を頭から流し直す。 |
| `Seek` | 「起動したシーク時間」（*Triggered Seek Time*）の位置へ飛ぶ。読み込みの間は映像が止まる。 |
| `TakeControl` | 流れている動画を止めて、このデバイスの動画に替える。音はこのデバイスからだけ出る。 |
| `ReleaseControl` | 割り込みをやめて、優先度がいちばん高い動画に戻す。 |
