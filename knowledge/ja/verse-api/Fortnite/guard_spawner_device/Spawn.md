# guard_spawner_device.Spawn

> 要約: ガードを出す（agent を渡すとその agent が出したことになる）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Tries to spawn a guard.
Spawn<public>():void = external {}

# Tries to spawn a guard. If *Auto Hire When Spawned* is set to *Triggering Player* the guard will be hired by `Instigator`.
Spawn<public>(Instigator:agent):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SpawnedEvent を購読して Spawn() → Spawn(P)` → `afterSpawn=1 afterSpawn(P)=2 (spawned) spawnedEvents=2`
<!-- CHK:BEGIN -->

## 注意点
- GetSpawnLimit が 1 でも、Spawn を重ねると GetAgents は 2 以上になった。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ガードを出す（agent を渡すとその agent が出したことになる）。
spawn_example := class(creative_device):
    @editable
    Target:guard_spawner_device = guard_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Spawn()
```
