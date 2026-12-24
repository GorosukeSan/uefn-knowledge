# rarity_component
> Summary: Gives an entity a rarity. Use the rank of an item for prices, frame colors or loot weights.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
The rarity itself is a [rarity](../rarity/README.md) value in `Rarity`, with five steps from `common_rarity` to `legendary_rarity`. An entity has only one rarity. For Fortnite items, use a value from [FortniteRarities](../../Fortnite/FortniteRarities/README.md).

Do not forget to set it. Left alone, it is the plain base `rarity`, which is none of the five and does not count as `common_rarity` either.

## How to use it
This example changes the buying price by rarity.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

SellPrice(Item:entity)<reads>:int =
    if (Rank := Item.GetComponent[rarity_component].Rarity):
        # Check from the highest down
        if (legendary_rarity[Rank]):
            500
        else if (epic_rarity[Rank]):
            200
        else if (rare_rarity[Rank]):
            80
        else:
            20
    else:
        0
```

Each rarity inherits from the one below. `epic_rarity[...]` succeeds for epic **or better**, so check from the highest down. Starting from the lowest, everything would match `common_rarity`.

`GetComponent` fails for an entity without the component, and the example returns 0 in that `else`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Component that denotes the rarity of an entity.
rarity_component<native><public> := class<final_super>(component):
    # The rarity of this entity. An entity can have only one rarity.
    var Rarity<public>:rarity = external {}

    OnBeginSimulation<override>():void = external {}

    OnEndSimulation<override>():void = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Rarity` | `rarity` | The rarity. Can be changed with `set`. |

## Functions
| Function | Description |
| --- | --- |
| `OnBeginSimulation`, `OnEndSimulation` | Handle the start and end of the component. The last `Rarity` can still be read after the entity leaves the scene (v44.00). |

## Related
- [Weighted loot](../../../uefn/06_Samples/WeightedLoot.md)
