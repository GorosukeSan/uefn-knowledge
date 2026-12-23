# bouncer_device

> 要約: プレイヤーや乗り物などを、任意の演出つきで空中へ打ち上げるバウンサーを作るデバイス。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to create a bouncer that can launch players, vehicles, and more into the air with optional effects.
bouncer_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the condition in the *On Bounced Trigger* option is met and someone or something is launched.
    #  * Sends the `agent` that bounced. If a vehicle bounced, sends the driver. If a projectile bounced, sends its instigator.
    #  * Sends `false` if something else bounced, including a vehicle with no driver
    BouncedEvent<public>:listenable(?agent) = external {}

    # Signaled when the heal effect starts for an `agent`.
    HealStartEvent<public>:listenable(agent) = external {}

    # Signaled when the heal effect stops for an `agent`.
    HealStopEvent<public>:listenable(agent) = external {}

    # Enables bouncing on this device, as well as any visual and audio effects.
    Enable<public>():void = external {}

    # Disables bouncing on this device, as well as any visual and audio effects.
    Disable<public>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `BouncedEvent` | `BouncedEvent<public>:listenable(?agent) = external {}` | Signaled when the condition in the *On Bounced Trigger* option is met and someone or something is launched. * Sends the `agent` that bounced. If a vehicle bounc |
| `HealStartEvent` | `HealStartEvent<public>:listenable(agent) = external {}` | Signaled when the heal effect starts for an `agent`. |
| `HealStopEvent` | `HealStopEvent<public>:listenable(agent) = external {}` | Signaled when the heal effect stops for an `agent`. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables bouncing on this device, as well as any visual and audio effects. |
| [Disable](Disable.md) | Disables bouncing on this device, as well as any visual and audio effects. |

## 実機での挙動
<!-- CHK:BEGIN -->
