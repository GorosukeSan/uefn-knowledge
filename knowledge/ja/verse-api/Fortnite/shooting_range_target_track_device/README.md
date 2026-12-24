# shooting_range_target_track_device

> 要約: プレイヤーが撃って様々なイベントを起こせる、カスタマイズ可能なポップアップターゲットを並べたトラックのデバイス。ブルズアイヒットやノックダウンなどのイベントを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `BullseyeHitEvent` | `BullseyeHitEvent<public>:listenable(tuple()) = external {}` | 的の中心部に当たったときに通知する。 |
| `HitEvent` | `HitEvent<public>:listenable(tuple()) = external {}` | 的にプレイヤーの攻撃が当たったときに通知する。 |
| `KnockdownEvent` | `KnockdownEvent<public>:listenable(tuple()) = external {}` | 的にプレイヤーの攻撃が当たったときに通知する。 |
| `HopUpEvent` | `HopUpEvent<public>:listenable(tuple()) = external {}` | 的が少し上に動き、当てにくくなったときに通知する。 |
| `HopDownEvent` | `HopDownEvent<public>:listenable(tuple()) = external {}` | 的が少し下に動き、当てにくくなったときに通知する。 |
| `PopUpEvent` | `PopUpEvent<public>:listenable(tuple()) = external {}` | 的が寝た状態から起き上がって直立したときに通知する。 |
| `PopDownEvent` | `PopDownEvent<public>:listenable(tuple()) = external {}` | 的が直立した状態から倒れて寝たときに通知する。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | このデバイスを有効にする。 |
| [Disable](Disable.md) | このデバイスを無効にする。 |
| [Reset](Reset.md) | ターゲットを初期設定の状態へ戻す。 |
| [HopUp](HopUp.md) | トラックに取り付けられたアクティブな（直立している）ターゲットを少し上げて、当てにくくする。 |
| [HopDown](HopDown.md) | トラックに取り付けられたアクティブな（直立している）ターゲットを少し下げて、当てにくくする。 |
| [PopUp](PopUp.md) | トラックに取り付けられたターゲットを倒れた状態（非アクティブ）から直立した状態（アクティブ）へ遷移させる。 |
| [PopDown](PopDown.md) | トラックに取り付けられたターゲットを直立した状態（アクティブ）から倒れた状態（非アクティブ）へ遷移させる。 |
| `EnableTrackMovement` | トラック上の移動を有効にする。ターゲットの移動自体は開始しない。 |
| `DisableTrackMovement` | トラック上の移動を無効にし、再び有効にするまで移動が起きないようにする。 |
| `ActivateTrack` | 移動トラックをアクティブにする。 |
| `DeactivateTrack` | 移動トラックを非アクティブにする。 |
| `MoveToEnd` | ターゲットをトラックの終端へ向けて移動させ始める。 |
| `MoveToStart` | ターゲットをトラックの始端へ向けて移動させ始める。 |

## 実機での挙動
- v44.00: `PopUp → PopUpEvent / PopDownEvent の回数` → `popUp→ popUp=0 popDown=0`
<!-- CHK:BEGIN -->
