# npc_spawner_device.Reset

> 要約: スポーン数をリセットし、新しいバッチのキャラクターをスポーンできるようにする。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Resets the spawn count allowing spawning of a new batch of characters.
(/Fortnite.com/Devices/npc_spawner_device:)Reset<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- v44.00: `Disable → Spawn → 1.5 秒 → GetAgents → Enable → Reset → Spawn → 1.5 秒 → GetAgents → DespawnAll` → `disabledSpawn agents=0 | enable+reset+spawn agents=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

reset_example := class(creative_device):
    @editable
    Device:npc_spawner_device = npc_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # スポーン数をリセットして新しいバッチを出せるようにする。
        Device.Reset()
```
