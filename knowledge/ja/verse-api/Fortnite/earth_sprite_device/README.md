# earth_sprite_device

> 要約: 武器を渡すと、ランダムなレジェンダリー武器またはカスタムのアイテムリストと交換できるスプライトを作るデバイス。`enableable` を実装する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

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
| `WeaponConsumedEvent` | `WeaponConsumedEvent<public>:listenable(agent) = external {}` | プレイヤーが Earth Sprite に武器を渡したときに発火する。引き起こした `agent` を渡す。 |
| `GrantTimerCompletedEvent` | `GrantTimerCompletedEvent<public>:listenable(?agent) = external {}` | 付与タイマーが完了したときに発火する。引き起こした `agent` を渡す。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にし、スプライトが記録しているトレード回数をすべてリセットする。 |
| `Disable` | このデバイスを無効にする。 |
| `IsEnabled` | 有効なら成功し、無効なら失敗する（`<decides>`）。 |
| `EnableItemGranting` | アイテムを付与する機能を有効にする。 |
| `DisableItemGranting` | アイテムを付与する機能を無効にする。操作や武器の消費は引き続きできる。 |
| `Hide` | Earth Sprite を見えなくする。 |
| `Show` | Earth Sprite を見えるようにする。 |
| `EnableTradingForPlayer` | `Agent` がトレードできるようにし、このスプライトでのトレード回数をリセットする。 |
| `DisableTradingForPlayer` | `Agent` がトレードできないようにする。 |
