# shooting_range_target_device

> 要約: `agent` が撃って様々なイベントを起こせる、カスタマイズ可能な単体のポップアップターゲットのデバイス。ブルズアイヒットやノックダウン、出入りのイベントを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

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
| `BullseyeHitEvent` | `BullseyeHitEvent<public>:listenable(tuple()) = external {}` | Signaled when the target is hit in the bullseye area. |
| `HitEvent` | `HitEvent<public>:listenable(tuple()) = external {}` | Signaled when the target is hit by an `agent`. |
| `KnockdownEvent` | `KnockdownEvent<public>:listenable(tuple()) = external {}` | Signaled when the target takes enough damage to get knocked down. |
| `HopUpEvent` | `HopUpEvent<public>:listenable(tuple()) = external {}` | Signaled when the target moves up slightly, making it harder to hit. |
| `HopDownEvent` | `HopDownEvent<public>:listenable(tuple()) = external {}` | Signaled when the target moves down slightly, making it harder to hit. |
| `PopUpEvent` | `PopUpEvent<public>:listenable(tuple()) = external {}` | Signaled when the target moves from laying flat to standing upright. |
| `PopDownEvent` | `PopDownEvent<public>:listenable(tuple()) = external {}` | Signaled when the target moves from standing upright to laying flat. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Reset](Reset.md) | Resets the target to its initial settings. |
| [HopUp](HopUp.md) | Moves an active (standing upright) target up slightly, in an effort to make it harder to hit. |
| [HopDown](HopDown.md) | Moves an active (standing upright) target down slightly, in an effort to make it harder to hit. |
| [PopUp](PopUp.md) | Causes a target to transition from lying flat (inactive) to standing upright (active). |
| [PopDown](PopDown.md) | Causes a target to transition from standing upright (active) to lying flat (inactive). |

## 実機での挙動
<!-- CHK:BEGIN -->
