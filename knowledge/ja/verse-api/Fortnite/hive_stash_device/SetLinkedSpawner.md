# hive_stash_device.SetLinkedSpawner

> 要約: ハイブスタッシュを`guard_spawner_device`または`npc_spawner_device`に紐づける。既存の紐づけは上書きされる。開いたときにそのスポナーを作動させ、出てきた`agent`を救出する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Link the hive stash to `GuardSpawner`. This overrides the hive stash's existing link if one exists.
# * If the hive stash opens with a linked spawner, trigger the spawner and rescue the resulting `agent` from the hive stash.
# * The rescued `agent` respects its spawner's events, functions, spawn count, and spawn limits.
SetLinkedSpawner<public>(GuardSpawner:guard_spawner_device):void = external {}

# Link the hive stash to `NPCSpawner`. This overrides the hive stash's existing link if one exists.
# * If the hive stash opens with a linked spawner, trigger the spawner and rescue the resulting `agent` from the hive stash.
# * The rescued `agent` respects its spawner's events, functions, spawn count, and spawn limits.
SetLinkedSpawner<public>(NPCSpawner:npc_spawner_device):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# スタッシュにガードスポナーを結びつける。
setlinkedspawner_example := class(creative_device):
    @editable
    Stash:hive_stash_device = hive_stash_device{}
    @editable
    Spawner:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Stash.SetLinkedSpawner(Spawner)
```
