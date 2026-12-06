# hive_stash_device.SetLinkedSpawner

> Summary: Link the hive stash to `GuardSpawner`. This overrides the hive stash's existing link if one exists. * If the hive stash opens with a linked spawner, trigger the spawner and rescue the resulting `agent` from the hive stash. * The rescued `agent` respects its spawner's events, functions, spawn count, and spawn limits.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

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
