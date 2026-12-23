# npc_spawner_device.SpawnAt

> 要約: 指定した`Position`にNPCをスポーンさせ、`?agent`を返す。`Rotation`省略時はデバイスの向きを使う。最大スポーン数に達していれば`false`を返す。NPCの読み込みに時間がかかるため待機する（`<suspends>`）。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Spawn a NPC at the given position. When Rotation is not provided, it will default to the Device`s rotation.
# Returns the agent spawned or false if the device has reached its maximum spawn count.
# This function is `<suspends>` because it takes time to load the NPC before it can be returned.
SpawnAt<public>(Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:?(/Verse.org/SpatialMath:)rotation = external {})<suspends>:?agent = external {}
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）

## 実機での挙動
- v44.00: `GetAgents → Spawn → 2 秒 → GetAgents と SpawnedEvent の回数 → SpawnAt(装置の 5m 上) の戻り値 → DespawnAll(false) → 1 秒 → GetAgents` → `agents0=0 afterSpawn agents=1 events=1 | spawnAt=0 agents=1 events=1 | despawnAll agents=0`
- v44.00: 既定の AI スポナー（同時に出せる数 1）で、Spawn で 1 体出ている状態の SpawnAt は false を返し、数も増えなかった。
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

spawnat_example := class(creative_device):
    @editable
    Device:npc_spawner_device = npc_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Position := vector3{Left := 0.0, Up := 100.0, Forward := 300.0}
        Spawned := Device.SpawnAt(Position)
        if (Npc := Spawned?):
            Print("NPC をスポーンした")
        else:
            Print("最大スポーン数に達している")
```
