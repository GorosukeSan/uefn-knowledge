# shooting_range_target_track_device

> 要約: レールの上を左右に動く、射撃の的です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
動く的を狙わせたいときに使います。起こす・倒す・当たりを受け取る、の使い方は、動かない的の[shooting_range_target_device](../shooting_range_target_device/README.md)と同じです。このページでは、レールの動かし方を説明します。

## 使い方
スタートすると的が端から端へ往復し、倒されると止まります。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

moving_target_device := class(creative_device):

    @editable
    StartButton:button_device = button_device{}

    @editable
    Target:shooting_range_target_track_device = shooting_range_target_track_device{}

    # 端から端まで動くのにかかる秒数
    @editable
    TripSeconds:float = 4.0

    OnBegin<override>()<suspends>:void =
        loop:
            StartButton.InteractedWithEvent.Await()
            Target.Reset()
            Target.EnableTrackMovement()
            race:
                Target.KnockdownEvent.Await()
                MoveBackAndForth()
            Target.DisableTrackMovement()

    MoveBackAndForth()<suspends>:void =
        loop:
            Target.MoveToEnd()
            Sleep(TripSeconds)
            Target.MoveToStart()
            Sleep(TripSeconds)
```

デフォルトの設定では、的はゲームの開始時から自分で動き続けます。コードで動かすときは、詳細パネルの*Active at Game Start*・*Continuous Movement*・*Move on Proximity*をオフにします。レールの長さ（*Length*）は1タイルしかないので、伸ばしてから、片道にかかる時間を`TripSeconds`に入れます。

`MoveToEnd`はレールの終点へ、`MoveToStart`は始点へ向かわせます。着いたことを知らせるイベントはないので（v44.10）、往復させるなら片道にかかる秒数を待ってから折り返します。

### 動きを許す関数と、動かす関数
`EnableTrackMovement`は、レールで動けるようにするだけで、的は動き出しません。動かすには、続けて`ActivateTrack`や`MoveToEnd`を呼びます。`DisableTrackMovement`の後は、もう一度許すまで動きません。

## 動きと注意点
- 始めから起きている的に`PopUp`を呼んでも、`PopUpEvent`は届きません。無効の間に`PopDown`を呼んだときも、イベントは届きません（いずれもv44.00）。
- 倒された的は、デフォルトでは2秒後に自分で起き上がります。倒れたままにするなら、*Reset Time Type*を*Never*にします。
- `Reset`は始めの姿勢に戻します。倒れた的に呼ぶと起き上がり、`PopUpEvent`も届きました（v44.00）。

## 宣言
```verse
# A set of customizable pop up targets that can be hit by players to trigger various events.
shooting_range_target_track_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when target is hit in the bullseye area.
    BullseyeHitEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target is hit by a player.
    HitEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target is hit by a player.
    KnockdownEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target moves up slightly, making it harder to hit.
    HopUpEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target moves down slightly, making it harder to hit.
    HopDownEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target moves from laying flat to standing upright.
    PopUpEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target moves from standing upright to laying flat.
    PopDownEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets the target to its initial settings.
    (/Fortnite.com/Devices/shooting_range_target_track_device:)Reset<public>():void = external {}

    # Moves an active (standing upright) target attached to the track up slightly, in an effort to make it harder to hit
    HopUp<public>():void = external {}

    # Moves an active (standing upright) target attached to the track down slightly, in an effort to make it harder to hit
    HopDown<public>():void = external {}

    # Causes the target attached to the track to transition from lying flat (inactive) to standing upright (active)
    PopUp<public>():void = external {}

    # Causes the target attached to the track to transition from standing upright (active) to lying flat (inactive)
    PopDown<public>():void = external {}

    # Enables movement on the track. This does not start the target moving, it only enables movement.
    EnableTrackMovement<public>():void = external {}

    # Disables movement on the track. This prevents any movement from occurring, until track movement is enabled again.
    DisableTrackMovement<public>():void = external {}

    # Activates the movement track.
    ActivateTrack<public>():void = external {}

    # Deactivates the movement track.
    DeactivateTrack<public>():void = external {}

    # Starts the target moving toward the end of the track.
    MoveToEnd<public>():void = external {}

    # Starts the target moving toward the start of the track.
    MoveToStart<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `BullseyeHitEvent` | `listenable(tuple())` | 中心に当たったときに届く。 |
| `HitEvent` | `listenable(tuple())` | 当たったときに届く。 |
| `KnockdownEvent` | `listenable(tuple())` | 倒されたときに届く（digestの説明は`HitEvent`と同じ「プレイヤーが当てたとき」）。 |
| `HopUpEvent` | `listenable(tuple())` | 少し上へずれたときに届く。 |
| `HopDownEvent` | `listenable(tuple())` | 少し下へずれたときに届く。 |
| `PopUpEvent` | `listenable(tuple())` | 起き上がったときに届く。 |
| `PopDownEvent` | `listenable(tuple())` | 倒れたときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。 |
| `Reset` | 始めの状態に戻す。 |
| `HopUp` | 起きている的を、少し上へずらす。 |
| `HopDown` | 起きている的を、少し下へずらす。 |
| `PopUp` | 的を起こす。 |
| `PopDown` | 的を倒す。 |
| `EnableTrackMovement` | レールで動けるようにする。これだけでは動き出さない。 |
| `DisableTrackMovement` | レールで動けないようにする。 |
| `ActivateTrack` | レールの動きを始める。 |
| `DeactivateTrack` | レールの動きを止める。 |
| `MoveToEnd` | レールの終点へ向かわせる。 |
| `MoveToStart` | レールの始点へ向かわせる。 |
