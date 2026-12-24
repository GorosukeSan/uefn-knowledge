# basic_lootable_component

> Summary: A component that draws the contents of a chest. Register a [loot_pool](../loot_pool/README.md) and receive the contents with `SelectLoot` when it opens.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/LootPools`

## When to use it
Use it for chests, enemy drops and reward draws. One chest can combine separate draws, such as one weapon and two materials.

It is `@experimental`, so published islands cannot use it (as of v44.10). For an island you publish, follow [Drawing items by weight](../../../uefn/06_Samples/WeightedLoot.md).

## How to use it
Each interaction with this chest draws one weapon and puts it into the weapon hotbar of whoever opened it. Add the component to a chest entity that has a mesh and a [basic_interactable_component](../../Verse/basic_interactable_component/README.md). For a chest that opens only once, set `SuccessLimit` on the `basic_interactable_component`.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Armory }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

weapon_chest_component := class<final_super>(component):

    OnSimulate<override>()<suspends>:void =
        Lootable := GetOrAddLootable()
        if (Lid := Entity.GetComponent[interactable_component]):
            loop:
                Agent := Lid.SucceededEvent.Await()
                Open(Lootable, Agent)

    # When the entity re-enters the scene, reuses the one added before
    GetOrAddLootable():basic_lootable_component =
        if (Existing := Entity.GetComponent[basic_lootable_component]):
            Existing
        else:
            Added := basic_lootable_component{Entity := Entity}
            Entity.AddComponents(array{Added})
            Added.AddLootPool(MakePool())
            Added

    # Three pistols to one shotgun
    MakePool():weighted_loot_pool =
        Pool := weighted_loot_pool{}
        Pool.AddOption(weighted_loot_entry_item:
            EntityType := pistol_template
            WeightCalculator := loot_weight_calculator_fixed{Weight := 3.0}
        )
        Pool.AddOption(weighted_loot_entry_item:
            EntityType := shotgun_template
            WeightCalculator := loot_weight_calculator_fixed{Weight := 1.0}
        )
        Pool

    Open(Lootable:basic_lootable_component, Agent:agent):void =
        if (Loot := Lootable.SelectLoot[option{Agent}]):
            for:
                Hotbar : Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)
                Item : Loot
            do:
                Added := Hotbar.AddItem(Item)
                if (Added.GetError[]):
                    Print("No free slot")
```

The draw is built from these types.

- [weighted_loot_pool](../weighted_loot_pool/README.md): holds the options and picks by weight
- [weighted_loot_entry_item](../weighted_loot_entry_item/README.md): one option
- [loot_weight_calculator_fixed](../loot_weight_calculator_fixed/README.md): how likely it is
- [loot_roll_calculator_fixed](../loot_roll_calculator_fixed/README.md): how many times to draw

## Behavior and notes
What you get are entities that have been created but placed nowhere. Players cannot see them until you put them into an inventory or add them to the scene.

With no pools registered, `SelectLoot` still succeeds and returns an empty array (v44.00). If nothing comes out, look at the number of results, not at whether it succeeded.

Adding the same pool twice with `AddLootPool` draws from it twice. `RemoveLootPool` removes only the first one, and fails if it is not there.

`SourceLootPools`, seen in older samples, was removed in v44.00. Register pools with `AddLootPool`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A `lootable_component` that contains loot pools and a selection mechanism that calls into each of them once.
basic_lootable_component<public> := class(lootable_component):
    @available {MinUploadedAtFNVersion := 4400}
    # Returns this component's loot pools, in the order `SelectLoot` queries them.
    GetLootPools<public>()<reads>:[]loot_pool = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Adds `Pool` after this component's existing loot pools.
    # A pool that is added more than once is queried once for each time it was added.
    AddLootPool<public>(Pool:loot_pool)<transacts>:void = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Removes the first occurrence of `Pool` from this component's loot pools.
    # Fails if `Pool` is not one of this component's loot pools.
    RemoveLootPool<public>(Pool:loot_pool)<transacts><decides>:void = external {}

    # Calls `SelectLoot` on each pool returned by `GetLootPools` and returns an array combining all of the results.
    SelectLoot<override>(Instigator:?entity)<transacts><decides>:[]entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description |
| --- | --- |
| `AddLootPool` | Registers a pool at the end. |
| `RemoveLootPool` | Removes one registered pool. Fails if it is not there. |
| `GetLootPools` | Returns the registered pools in the order they are drawn. |
| `SelectLoot` | Draws once from every pool and returns everything in one array. The argument is who opened it. |
