# hive_stash_device.SetLinkedSpawnerFromAgent

> Summary: If `Agent` was spawned by a `guard_spawner_device` or `npc_spawner_device`, link the hive stash to that spawner. This overrides the hive stash's existing link if one exists. * Fails if `Agent` is not from a `guard_spawner_device` or `npc_spawner_device`, or if `Agent` was already eliminated. * If the hive stash opens with a linked spawner, trigger the spawner and rescue the resulting `agent` from the hive stash. * The rescued `agent` respects its spawner's events, functions, spawn count, and spawn limits.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# If `Agent` was spawned by a `guard_spawner_device` or `npc_spawner_device`, link the hive stash to that spawner. This overrides the hive stash's existing link if one exists.
# * Fails if `Agent` is not from a `guard_spawner_device` or `npc_spawner_device`, or if `Agent` was already eliminated.
# * If the hive stash opens with a linked spawner, trigger the spawner and rescue the resulting `agent` from the hive stash.
# * The rescued `agent` respects its spawner's events, functions, spawn count, and spawn limits.
SetLinkedSpawnerFromAgent<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- Fails if `Agent` did not come from the spawner above, or has already been eliminated.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

setlinkedspawnerfromagent_example := class(creative_device):
    @editable
    Target:hive_stash_device = hive_stash_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Target.SetLinkedSpawnerFromAgent[Agent]):
            Print("SetLinkedSpawnerFromAgent が成功した")
        else:
            Print("SetLinkedSpawnerFromAgent が失敗した")
```
