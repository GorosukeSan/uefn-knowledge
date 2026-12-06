# earth_sprite_device

> 要約: 武器を渡すと、ランダムなレジェンダリー武器またはカスタムのアイテムリストと交換できるスプライトを作るデバイス。`enableable` を実装する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Use to create a sprite that players can trade in a weapon for a random legendary weapon or a custom item list.
earth_sprite_device<public> := class<concrete><final>(creative_device_base, enableable):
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
