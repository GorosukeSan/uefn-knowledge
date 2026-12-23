# npc_spawner_device.Disable

> 要約: このデバイスを無効にする。*Despawn AIs When Disabled*が設定されていればキャラクターもデスポーンする。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Disables this device. Characters will despawn if *Despawn AIs When Disabled* is set.
Disable<public>():void = external {}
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

disable_example := class(creative_device):
    @editable
    Device:npc_spawner_device = npc_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
