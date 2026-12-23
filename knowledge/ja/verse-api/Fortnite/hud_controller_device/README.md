# hud_controller_device

> 要約: プレイヤーまたはチームに対して、HUD の一部を表示・非表示にするデバイス。`hud_message_device` などと併用する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to show or hide parts of the HUD for players or teams. Use this with other devices such as the `hud_message_device`, `map_indicator_device`, and `billboard_device` to control exactly how much information players can see during a game, as well as how and when they see that information.
hud_controller_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Sets the *Affected Class* option to `Agent`'s class.
    UpdateAffectedClass<public>(Agent:agent):void = external {}

    # Sets the *Affected Team* option to `Agent`'s team.
    UpdateAffectedTeam<public>(Agent:agent):void = external {}

    # Resets the *Affected Class* option to its starting value.
    ResetAffectedClass<public>():void = external {}

    # Resets the *Affected Team* option to its starting value.
    ResetAffectedTeam<public>():void = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [UpdateAffectedClass](UpdateAffectedClass.md) | Sets the *Affected Class* option to `Agent`'s class. |
| [UpdateAffectedTeam](UpdateAffectedTeam.md) | Sets the *Affected Team* option to `Agent`'s team. |
| [ResetAffectedClass](ResetAffectedClass.md) | Resets the *Affected Class* option to its starting value. |
| [ResetAffectedTeam](ResetAffectedTeam.md) | Resets the *Affected Team* option to its starting value. |

## 実機での挙動
<!-- CHK:BEGIN -->
