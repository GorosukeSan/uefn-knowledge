# collectible_object_device

> 要約: 収集アイテムをワールドに置くデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to place a collectible item into the world.
collectible_object_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the collectible item is collected.
    # Sends the `agent` that collected the item.
    CollectedEvent<public>:listenable(agent) = external {}

    # Makes the collectible visible.
    Show<public>():void = external {}

    # Makes the collectible invisible.
    Hide<public>():void = external {}

    # Immediately respawns the object for the instigating agent.
    # This will be affected by the option *Consume If Collected By*.
    (/Fortnite.com/Devices/collectible_object_device:)Respawn<public>(Agent:agent):void = external {}

    # Immediately respawns the object for all agents.
    RespawnForAll<public>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CollectedEvent` | `CollectedEvent<public>:listenable(agent) = external {}` | 収集アイテムが集められたときに通知する。アイテムを集めた `agent` を渡す。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Show` | コレクタブルを見えるようにする。 |
| `Hide` | コレクタブルを見えなくする。 |
| `Respawn` | きっかけとなった `agent` 向けにオブジェクトを即座にリスポーンする。*Consume If Collected By* の設定の影響を受ける。 |
| `RespawnForAll` | すべての `agent` 向けにオブジェクトを即座にリスポーンする。 |
