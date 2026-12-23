# damage_amplifier_powerup_device

> 要約: `agent` の与ダメージを一時的に増幅するパワーアップデバイス。そのとき使っている武器すべてに適用される。`powerup_device` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to amplify an `agent`'s damage temporarily. This applies to any weapon the `agent` is using at the time of the powerup.
damage_amplifier_powerup_device<public> := class<concrete><final>(powerup_device):
    # Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device.
    # Will not apply to any currently applied effects.
    # For the Damage Amplifier Powerup, this is the damage multiplier.
    SetMagnitude<public>(Magnitude:float):void = external {}

    # Returns the current *Magnitude* for the powerup.
    # For the Damage Amplifier Powerup, this is the damage multiplier.
    GetMagnitude<public>()<transacts>:float = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetMagnitude](SetMagnitude.md) | Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device. Will not apply to any currently |
| [GetMagnitude](GetMagnitude.md) | Returns the current *Magnitude* for the powerup. For the Damage Amplifier Powerup, this is the damage multiplier. |

## 実機での挙動
<!-- CHK:BEGIN -->
