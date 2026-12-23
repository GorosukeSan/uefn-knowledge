# guard_spawner_device.Despawn

> 要約: 出ているガードを消す（agent を渡すとその agent が消したことになる）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Despawns guards.
Despawn<public>():void = external {}

# Despawns guards. `Instigator` will be considered as the eliminator of those guards.
Despawn<public>(Instigator:agent):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Spawn → Despawn() → Spawn → Despawn(P) ごとの GetAgents の数` → `spawned=1 despawn()=0 spawned=1 despawn(P)=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 出ているガードを消す（agent を渡すとその agent が消したことになる）。
despawn_example := class(creative_device):
    @editable
    Target:guard_spawner_device = guard_spawner_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Despawn()
```
