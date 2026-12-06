# collectible_object_device

> 要約: 収集アイテムをワールドに置くデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to place a collectible item into the world.
collectible_object_device<public> := class<concrete><final>(creative_device_base):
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
