# carryable_spawner_device.IsSpawned

> 要約: キャリアブルがワールドに存在しなければ失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Fails if the carryable does not exist in-world.
IsSpawned<public>()<decides><reads>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、IsSpawned と SpawnEvent が一致）: `IsSpawned → Despawn → IsSpawned → Spawn → IsSpawned・SpawnEvent → ForcePlayerToCarry(P) → PickUpEvent → IsEnabled・Disable・Enable` → `spawned0=1 despawn=0 spawn=1 ev=spawn | forceCarry ev=pickUp spawned=1 | enabled=1 disable=0 | despawnWhileCarried=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# キャリアブルがワールドに存在しなければ失敗する（`<decides>`）。
isspawned_example := class(creative_device):
    @editable
    Target:carryable_spawner_device = carryable_spawner_device{}

    OnBegin<override>()<suspends>:void =
        if (Target.IsSpawned[]):
            Print("IsSpawned が成功した")
        else:
            Print("IsSpawned が失敗した")
```
