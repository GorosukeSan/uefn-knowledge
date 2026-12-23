# collectible_object_device

> 要約: 収集アイテムをワールドに置くデバイス。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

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
| `CollectedEvent` | `CollectedEvent<public>:listenable(agent) = external {}` | Signaled when the collectible item is collected. Sends the `agent` that collected the item. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Show](Show.md) | Makes the collectible visible. |
| [Hide](Hide.md) | Makes the collectible invisible. |
| [Respawn](Respawn.md) | Immediately respawns the object for the instigating agent. This will be affected by the option *Consume If Collected By* |
| [RespawnForAll](RespawnForAll.md) | Immediately respawns the object for all agents. |

## 実機での挙動
<!-- CHK:BEGIN -->
