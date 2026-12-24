# shooting_range_target_device

> 要約: `agent` が撃って様々なイベントを起こせる、カスタマイズ可能な単体のポップアップターゲットのデバイス。ブルズアイヒットやノックダウン、出入りのイベントを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# A single customizable pop up target that can be hit by `agent`s to trigger various events.
shooting_range_target_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the target is hit in the bullseye area.
    BullseyeHitEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target is hit by an `agent`.
    HitEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target takes enough damage to get knocked down.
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
    (/Fortnite.com/Devices/shooting_range_target_device:)Reset<public>():void = external {}

    # Moves an active (standing upright) target up slightly, in an effort to make it harder to hit.
    HopUp<public>():void = external {}

    # Moves an active (standing upright) target down slightly, in an effort to make it harder to hit.
    HopDown<public>():void = external {}

    # Causes a target to transition from lying flat (inactive) to standing upright (active).
    PopUp<public>():void = external {}

    # Causes a target to transition from standing upright (active) to lying flat (inactive).
    PopDown<public>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `BullseyeHitEvent` | `BullseyeHitEvent<public>:listenable(tuple()) = external {}` | 的の中心部に当たったときに通知する。 |
| `HitEvent` | `HitEvent<public>:listenable(tuple()) = external {}` | 的に `agent` の攻撃が当たったときに通知する。 |
| `KnockdownEvent` | `KnockdownEvent<public>:listenable(tuple()) = external {}` | 的が倒れるだけのダメージを受けたときに通知する。 |
| `HopUpEvent` | `HopUpEvent<public>:listenable(tuple()) = external {}` | 的が少し上に動き、当てにくくなったときに通知する。 |
| `HopDownEvent` | `HopDownEvent<public>:listenable(tuple()) = external {}` | 的が少し下に動き、当てにくくなったときに通知する。 |
| `PopUpEvent` | `PopUpEvent<public>:listenable(tuple()) = external {}` | 的が寝た状態から起き上がって直立したときに通知する。 |
| `PopDownEvent` | `PopDownEvent<public>:listenable(tuple()) = external {}` | 的が直立した状態から倒れて寝たときに通知する。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `Reset` | ターゲットを初期設定の状態へ戻す。 |
| `HopUp` | アクティブな（直立している）ターゲットを少し上げて、当てにくくする。 |
| `HopDown` | アクティブな（直立している）ターゲットを少し下げて、当てにくくする。 |
| `PopUp` | ターゲットを倒れた状態（非アクティブ）から直立した状態（アクティブ）へ遷移させる。 |
| `PopDown` | ターゲットを直立した状態（アクティブ）から倒れた状態（非アクティブ）へ遷移させる。 |
