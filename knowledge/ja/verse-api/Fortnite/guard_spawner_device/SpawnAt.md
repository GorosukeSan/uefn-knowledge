# guard_spawner_device.SpawnAt

> 要約: 位置（と向き）を指定してガードを出し、その agent を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Spawn a guard at the given position. When Rotation is not provided, it will default to the Device`s rotation.
# Returns the agent spawned or false if the device has reached its maximum spawn count.
# This function is `<suspends>` because it takes time to load the NPC before it can be returned.
SpawnAt<public>(Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:?(/Verse.org/SpatialMath:)rotation = external {})<suspends>:?agent = external {}
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `デバイスの前 3m に SpawnAt → 返り値と GetAgents の数` → `result=agent agents=1`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 位置（と向き）を指定してガードを出し、その agent を返す。
spawnat_example := class(creative_device):
    @editable
    Target:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Maybe := Target.SpawnAt(vector3{Forward := 0.0, Left := 0.0, Up := 100.0})
        if (Found := Maybe?):
            Print("SpawnAt: agent が取れた")
        else:
            Print("SpawnAt: 該当なし")
```
