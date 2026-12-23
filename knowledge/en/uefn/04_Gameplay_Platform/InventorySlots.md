# Adding more weapon hotbar slots

> Summary: `SetMaxSlots` for carrying more than five weapons, and how that differs from what the HUD shows and lets you select.
> Applies to: UEFN v44.00 | Confidence: Verified (v44.00; the sample below itself is type-checked only)

## Problem / Background
The island setting for equipment slots only goes up to 5. You want players to carry more.

## Solution
Call `SetMaxSlots` on `fort_inventory_weapon_hotbar_component`. It can exceed the island setting.

### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Game }
using { /Fortnite.com/Itemization }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Gives every player a wider weapon hotbar
hotbar_size_component<public> := class<final_super>(component):

    @editable
    SlotCount:int = 8

    MaxTries:int = 20
    RetrySeconds:float = 0.5

    var Joined:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            Subscription := Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded)
            set Joined = option{Subscription}

    OnSimulate<override>()<suspends>:void =
        # Players who were already there before the subscription
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (Player : Playspace.GetPlayers()):
                OnPlayerAdded(Player)

    OnEndSimulation<override>():void =
        if (Subscription := Joined?):
            Subscription.Cancel()
        set Joined = false
        (super:)OnEndSimulation()

    OnPlayerAdded(Player:player):void =
        spawn{ Apply(Player) }

    # The hotbar may not exist right after joining, so try a few times
    Apply(Player:player)<suspends>:void =
        var Tries:int = 0
        loop:
            # Stop if the player left or this component ended while waiting
            if (Joined?, Player.IsActive[]) {}
            else:
                break
            Resized := ResizeHotbar(Player)
            set Tries += 1
            if (Resized? or Tries >= MaxTries):
                break
            Sleep(RetrySeconds)

    # True when a hotbar was found and resized
    ResizeHotbar(Player:player):logic =
        var Resized:logic = false
        for (Hotbar : Player.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
            Hotbar.SetMaxSlots(SlotCount)
            set Resized = true
        Resized
```

This gives everyone an 8-slot weapon hotbar. The hotbar may not exist right after joining, so it retries a few times.

Capacity and selectable slots are different things. With 10 slots you can hold 10 assault rifles, but only 5 are shown and selectable with normal controls. With `held_item_template`, 8 were selectable.

### How to place it
1. Pick one entity in the level and add hotbar_size_component.
2. Set SlotCount.

### What was found
| Tried | Result |
|---|---|
| `GetMaxSlots` by default | 5 |
| `SetMaxSlots` with 6 to 1000 | Read back unchanged |
| `SetMaxSlots` with 0 or negative | Became 0 |
| 12 `AddItem` calls with 10 slots | 10 added, errors from the 11th |
| 22 `AddItem` calls with 20 slots | 20 added, errors from the 21st |
| Shrink to 6 slots while holding 10 | 6 kept, 4 dropped to the ground |

| Items (10) | Slots on HUD | Number keys | Mouse wheel |
|---|---|---|---|
| Assault rifle | 5 | 1 to 5 | items 1 to 5, empty hands, item 1 |
| `held_item_template` | 8 | 1 to 6 | items 1 to 8, empty hands, item 1 |

The 9th and 10th were neither shown nor selectable in both cases.

### Variations

#### Equip an item that is not on the HUD
```verse
# fragment
for (Hotbar : Player.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
    Items := for (Item : Hotbar.Entity.GetEntities(), Part := Item.GetComponent[item_component]) { Part }
    if (Found := Items[Index]):
        Found.Equip()
```
Items you cannot select normally must be equipped from Verse, and you need your own UI to choose them.

## Anti-patterns
- Calling `SetMaxSlots` on other inventory types: only the weapon hotbar has it (V3506).
- Looking for the hotbar on the player entity itself: it is on a descendant ([PlayerStandardInfo](PlayerStandardInfo.md)).
- Writing `GetMaxSlots()`: it can fail, so call `GetMaxSlots[]` (V3511 otherwise).
- Shrinking slots without expecting drops: the overflow falls to the ground (which items fall first was not checked).
- Assuming the slot count survives respawn: not checked in UEFN yet.

## What was checked
- Type-checked (v44.10): the sample and fragment.
- Verified in game (v44.00): capacity with 10 and 20 slots; assault rifles from the 6th are not shown or selectable; `held_item_template` is shown and selectable up to the 8th.
- Checked one way only (v44.00): overflow dropping.
- Unverified: the sample at runtime, mixed item types, other weapons.

## Related
- [PlayerStandardInfo](PlayerStandardInfo.md)
- [SetMaxSlots](../../verse-api/Fortnite/fort_inventory_weapon_hotbar_component/SetMaxSlots.md)
