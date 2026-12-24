# weighted_loot_pool

> Summary: A pool whose options have weights, so some items come out often and others rarely.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/LootPools`

## When to use it
Add options with `AddOption` and draw with `SelectLoot`. Weights are ratios, not percentages: drawing 40 times from options weighted 1 and 3 gave 10 and 30 (v44.00).

For a chest, register it on a [basic_lootable_component](../basic_lootable_component/README.md). Without a chest, you can draw from it directly.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Armory }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Gives two drawn weapons to whoever presses the button
weapon_lottery_device := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Pool := MakePool()
        Context := loot_context{}
        if (Loot := Pool.SelectLoot[Context]):
            for:
                Hotbar : Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)
                Item : Loot
            do:
                Added := Hotbar.AddItem(Item)
                if (Added.GetError[]):
                    Print("No free slot")

    MakePool():weighted_loot_pool =
        Pool := weighted_loot_pool{RollCalculator := loot_roll_calculator_fixed{Rolls := 2}}
        # Pistol to shotgun, 3 to 1
        Pool.AddOption(weighted_loot_entry_item:
            EntityType := pistol_template
            WeightCalculator := loot_weight_calculator_fixed{Weight := 3.0}
        )
        Pool.AddOption(weighted_loot_entry_item{EntityType := shotgun_template})
        Pool
```

## Behavior and notes
`SelectLoot` fails when there are no options. With a roll count of 0, however, it succeeds and returns an empty array (v44.00).

The same item can come out repeatedly. To limit how many appear in one draw, set `MaxSelectionCount` on the option. When no option can be selected any more, the draw ends even if rolls remain.

`RemoveOption` removes only the first match. The `Options` field was removed in v44.00, so use `GetOptions()` to look inside. It is `@experimental`, so published islands cannot use it (as of v44.10).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A `loot_pool` that makes weighted random selections from its entries.
# Entries with higher weights are selected more often. `RollCalculator` determines how many independent selections are made in a single call to `SelectLoot`.
weighted_loot_pool<public> := class<concrete>(loot_pool):
    @editable
    # Determines how many independent selections are made from the entries in a single call to `SelectLoot`. Defaults to a fixed count of `1`.
    RollCalculator<public>:loot_roll_calculator = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Returns this pool's entries, in the order `SelectLoot` considers them.
    GetOptions<public>()<reads>:[]weighted_loot_entry = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Adds `Option` after this pool's existing entries.
    AddOption<public>(Option:weighted_loot_entry)<transacts>:void = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Removes the first instance of `Option` from this pool's entries.
    # Fails if `Option` is not one of this pool's entries.
    RemoveOption<public>(Option:weighted_loot_entry)<transacts><decides>:void = external {}

    # Makes weighted random samples from the entries returned by `GetOptions` and returns the combined loot.
    # Stops early if no entry has both a positive weight and selections remaining. A selected entry whose `GetEntryValue` fails adds no loot but still uses up a selection.
    # To change how entries are weighted, use a custom `loot_weight_calculator`.
    # Fails if `GetOptions` returns no entries.
    SelectLoot<override><final>(Context:loot_context)<transacts><decides>:[]entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `RollCalculator` | `loot_roll_calculator` | How many to draw at once. One if not set. |

## Functions
| Function | Description |
| --- | --- |
| `GetOptions` | Returns the options. |
| `AddOption` | Adds an option at the end. The same option can be added twice. |
| `RemoveOption` | Removes one option. Fails if it is not there. |
| `SelectLoot` | Draws and returns the resulting entities. |
