# npc_spawner_device.Spawn

> 要約: キャラクターのスポーンを試みる。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Tries to spawn a character.
Spawn<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、GetAgents の数と SpawnedEvent の回数が一致）: `GetAgents → Spawn → 2 秒 → GetAgents と SpawnedEvent の回数 → SpawnAt(装置の 5m 上) の戻り値 → DespawnAll(false) → 1 秒 → GetAgents` → `agents0=0 afterSpawn agents=1 events=1 | spawnAt=0 agents=1 events=1 | despawnAll agents=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

spawn_example := class(creative_device):
    @editable
    Device:npc_spawner_device = npc_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.Spawn()
```
