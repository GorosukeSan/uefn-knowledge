# hive_stash_device.SetLinkedSpawner

> Summary: Link the hive stash to `GuardSpawner`. This overrides the hive stash's existing link if one exists. * If the hive stash opens with a linked spawner, trigger the spawner and rescue the resulting `agent` from the hive stash. * The rescued `agent` respects its spawner's events, functions, spawn count, and spawn limits.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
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

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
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
