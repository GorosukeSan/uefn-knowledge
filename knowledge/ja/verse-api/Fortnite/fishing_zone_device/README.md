# fishing_zone_device

> 要約: 釣り大会や魚をリソースとして集めるといった釣りの仕組みを体験に加えるデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to add fishing mechanics to experiences, such as:
# * Fishing competitions between players.
# * Collecting fish as a resource.
# * Fishing minigames with their own rewards.
fishing_zone_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` catches a fish.
    # Sends the `agent` that caught the fish.
    CaughtEvent<public>:listenable(agent) = external {}

    # Signaled when all items have been caught and removed.
    # Sends the `agent` that caught the last fish.
    EmptyEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets the number of available uses for this device back to *Uses Allowed*.
    (/Fortnite.com/Devices/fishing_zone_device:)Reset<public>():void = external {}

    # Returns all caught and removed items to the inventory. This only works when *Pool Type* is set to *Device Inventory*.
    Restock<public>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CaughtEvent` | `CaughtEvent<public>:listenable(agent) = external {}` | `agent` が魚を釣ったときに通知する。魚を釣った `agent` を渡す。 |
| `EmptyEvent` | `EmptyEvent<public>:listenable(agent) = external {}` | すべてのアイテムが釣り上げられてなくなったときに通知する。最後の魚を釣った `agent` を渡す。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `Reset` | 利用可能回数を *Uses Allowed* の値に戻す。 |
| [Restock](Restock.md) | 釣り上げて取り除かれたアイテムをすべて在庫に戻す。*Pool Type* が *Device Inventory* のときのみ動作する。 |
