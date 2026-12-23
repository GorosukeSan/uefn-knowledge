# pinball_flipper_device

> 要約: 触れたプレイヤーを動かし、ダメージやスコアを与えるデバイス。既定ではどのプレイヤーが正面から触れても作動する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to move, damage, and give scores to players that interact with it. By default, it is activated by any player touching its front face, which rotates it counterclockwise and knocks those players away from it and slightly upward.
pinball_flipper_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device is activated by an `agent`.
    # Sends the `agent` that activated this device.
    ActivatedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Causes `Agent` to activate this device.
    Activate<public>(Agent:agent):void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ActivatedEvent` | `ActivatedEvent<public>:listenable(agent) = external {}` | Signaled when this device is activated by an `agent`. Sends the `agent` that activated this device. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Activate](Activate.md) | Causes `Agent` to activate this device. |

## 実機での挙動
<!-- CHK:BEGIN -->
