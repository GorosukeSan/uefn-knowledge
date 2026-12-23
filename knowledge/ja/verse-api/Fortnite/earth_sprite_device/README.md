# earth_sprite_device

> 要約: 武器を渡すと、ランダムなレジェンダリー武器またはカスタムのアイテムリストと交換できるスプライトを作るデバイス。`enableable` を実装する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Use to create a sprite that players can trade in a weapon for a random legendary weapon or a custom item list.
earth_sprite_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Enable the device, and resets all trade counts the Sprite is tracking.
    Enable<override>():void = external {}

    # Disable the device.
    Disable<override>():void = external {}

    # Succeeds if the device is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Triggers when a player gives the Earth Sprite a weapon.
    # Sends the triggering `agent`.
    WeaponConsumedEvent<public>:listenable(agent) = external {}

    # Triggers when the grant timer has completed.
    # Sends the triggering `agent`.
    GrantTimerCompletedEvent<public>:listenable(?agent) = external {}

    # Enable the device's ability to grant items.
    EnableItemGranting<public>():void = external {}

    # Disable the device's ability to grant items. Can still interact and consume weapons.
    DisableItemGranting<public>():void = external {}

    # Makes the Earth Sprite invisible.
    Hide<public>():void = external {}

    # Makes the Earth Sprite visible.
    Show<public>():void = external {}

    # Allows a `agent` to trade, and will reset the `agent`'s trade count for this Sprite.
    EnableTradingForPlayer<public>(Agent:agent):void = external {}

    # Prevents the `agent` from trading.
    DisableTradingForPlayer<public>(Agent:agent):void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `WeaponConsumedEvent` | `WeaponConsumedEvent<public>:listenable(agent) = external {}` | Triggers when a player gives the Earth Sprite a weapon. Sends the triggering `agent`. |
| `GrantTimerCompletedEvent` | `GrantTimerCompletedEvent<public>:listenable(?agent) = external {}` | Triggers when the grant timer has completed. Sends the triggering `agent`. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enable the device, and resets all trade counts the Sprite is tracking. |
| [Disable](Disable.md) | Disable the device. |
| [IsEnabled](IsEnabled.md) | Succeeds if the device is enabled, fails if it's disabled. |
| [EnableItemGranting](EnableItemGranting.md) | Enable the device's ability to grant items. |
| [DisableItemGranting](DisableItemGranting.md) | Disable the device's ability to grant items. Can still interact and consume weapons. |
| [Hide](Hide.md) | Makes the Earth Sprite invisible. |
| [Show](Show.md) | Makes the Earth Sprite visible. |
| [EnableTradingForPlayer](EnableTradingForPlayer.md) | Allows a `agent` to trade, and will reset the `agent`'s trade count for this Sprite. |
| [DisableTradingForPlayer](DisableTradingForPlayer.md) | Prevents the `agent` from trading. |

## 実機での挙動
<!-- CHK:BEGIN -->
