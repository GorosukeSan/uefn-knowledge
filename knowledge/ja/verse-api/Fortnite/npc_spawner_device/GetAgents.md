# npc_spawner_device.GetAgents

> 要約: このデバイスが生成したすべての`agent`を配列で返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Get all agents created by this device.
GetAgents<public>()<transacts>:[]agent = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、GetAgents の数と SpawnedEvent の回数が一致）: `GetAgents → Spawn → 2 秒 → GetAgents と SpawnedEvent の回数 → SpawnAt(装置の 5m 上) の戻り値 → DespawnAll(false) → 1 秒 → GetAgents` → `agents0=0 afterSpawn agents=1 events=1 | spawnAt=0 agents=1 events=1 | despawnAll agents=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

getagents_example := class(creative_device):
    @editable
    Device:npc_spawner_device = npc_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Agents := Device.GetAgents()
        Print("生成済みの NPC: {Agents.Length} 体")
```
