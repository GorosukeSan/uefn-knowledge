# health_powerup_device

> 要約: `agent` の体力やシールドを回復するパワーアップデバイス。`powerup_device` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to regenerate an `agent`'s health and/or shields.
health_powerup_device<public> := class<concrete><final>(powerup_device):
    # Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device.
    # Will not apply to any currently applied effects.
    # For the Health Powerup, this is the amount of health or shield that the powerup will add or remove,
    SetMagnitude<public>(Magnitude:float):void = external {}

    # Returns the current *Magnitude* for the powerup.
    # For the Health Powerup, this is the amount of health or shield that the powerup will add or remove,
    GetMagnitude<public>()<transacts>:float = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetMagnitude](SetMagnitude.md) | Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device. Will not apply to any currently |
| [GetMagnitude](GetMagnitude.md) | Returns the current *Magnitude* for the powerup. For the Health Powerup, this is the amount of health or shield that the |

## 実機での挙動
<!-- CHK:BEGIN -->
