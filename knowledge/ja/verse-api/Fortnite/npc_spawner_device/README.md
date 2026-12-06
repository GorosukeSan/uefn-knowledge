# npc_spawner_device

> 要約: キャラクター定義アセットで作った NPC をスポーンするデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to spawn NPCs made with Character Definition asset.
npc_spawner_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `SpawnedEvent` | `SpawnedEvent<public>:listenable(agent) = external {}` | Signaled when a character is spawned. Sends the `agent` character who was spawned. |
| `EliminatedEvent` | `EliminatedEvent<public>:listenable(device_ai_interaction_result) = external {}` | Signaled when a character is eliminated. `Source` is the `agent` that eliminated the character. If the character was eliminated by a non-agent then `Source` is |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. Characters will start to spawn. |
| [Disable](Disable.md) | Disables this device. Characters will despawn if *Despawn AIs When Disabled* is set. |
| [Reset](Reset.md) | Resets the spawn count allowing spawning of a new batch of characters. |
| [SetNPCCharacterDefinition](SetNPCCharacterDefinition.md) | Set the NPC character definition to use. Fails if the character type is different from one in the current definition. |
| [Spawn](Spawn.md) | Tries to spawn a character. |
| [DespawnAll](DespawnAll.md) | Despawns all characters. If set, `Instigator` will be considered as the eliminator of those characters. |
| [SpawnAt](SpawnAt.md) | Spawn a NPC at the given position. When Rotation is not provided, it will default to the Device`s rotation. Returns the |
| [GetAgents](GetAgents.md) | Get all agents created by this device. |
