# Granting items, inventory, class setup and equipment VFX

> Summary: How to hand out starting items and take them back, preventing loss or double distribution caused by class switching, how to build Scene Graph items, equipment VFX attached to a character, and changing values of standard components that cannot be inherited. Mismatched equipment slots and exclusivity indexes, and rarity settings, are also here.
> Applies to: UEFN v44.10

## Problem / Background
- Using the class designer's starting items together with Verse granting hands them out twice. Reapplying the class every round wipes the inventory.
- If items are merged into an existing stack, you cannot take back only what you handed out.
- Attaching a `particle_system_component` to a character entity from Verse has a known bug where it looks choppy to other players.
- Standard components such as weapons are `class<internal>` / `var<private>` and cannot be inherited or overridden.

## Solution

### 1. Division of responsibility between class and items
- Switch class only once at start. Hand out starting weapons from Verse. `bGrantItemsOnRespawn=false`.
- Place the class selector behind the scenes with `clearItemsOnSwitch=false` and `bRespawnPlayerOnSwitch=false`.
- Granting is `CanAddItemDistribute` → spend coins → `AddItemDistribute`, and refund on failure.

### 2. Keep the item entity of what you handed out so you can reliably take it back
- Find the hotbar with `Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)` and `AddItem(Item, ?AllowMergeItems := false)`. Do not let it merge.
- To take it back, from the item entity you kept, `GetComponent[item_component].GetParentInventory[]` → `RemoveItem(Item)`.
- To reduce by one: if `stackable_component.StackSize > 1`, reduce it with `SetStackSize`; otherwise remove it from the inventory. Find the owner by walking up parents until you can cast to `agent[]`.

### 3. Build "things you can pick up" with Scene Graph
- Just `AddComponents` a mesh, `item_component` and `fort_item_pickup_interactable_component` to a bare `entity{}` and it becomes a pickable item. To put it in the world, use `item_component.Drop[transform]`.
- Pickup is judged by whether the result of `ChangeInventoryEvent.Await()` has a value in `CurrentInventory` (went into an inventory) or `false` (went to the world).
- "One per person" receives `add_item_query_event` and returns `Query.AddError(...)` (works for both pickup and granting). For simple cases `MaxStackSize = 1` is enough.
- To detect holder changes (equipped / inventory), wait on `race(ChangeEquippedEvent, ChangeInventoryEvent)` and put it in a base that calls attach/detach only when something changed.

### 4. VFX that follow a character use the Visual Effect Powerup Device
- Use a Visual Effect Powerup that attaches your own Niagara to a socket. It follows while running and is visible to everyone. Remove it with `Clear` (41.20 and later).
- If the custom Effect Exclusivity Index is the same, the later one replaces the earlier (all defaults are mutually exclusive). Use a different number per body part. One Powerup device can be used in only one place.
- In Verse, Niagara is treated as a `particle_system_component` (a subclass per asset).

### 5. For standard components that cannot be inherited, call the public setters at runtime
- Attach a settings component to the prefab and write values with the public `Set…()`. For items not in the table, return them to the defaults captured at start.
- Engine-side modifiers (scale and health in the NPC definition) and Verse multipliers multiply. Unify on one of them.

### 6. Validating the item catalog
- At startup, list every defect of required components (ID, description, icon) and every duplicate ID, by kind, and exclude both of any duplicated ID from registration and report an error (letting only one through is undefined).

### 7. Weapon and held-item entities built from Verse (v43.00)
- In v43.00 `<final>` was removed from the `Items` / `Weapons` entity classes, so they can be inherited. Creating `class(<weapon class>){}` and calling `AddEntities` worked.
  - However, depending on the kind, neither the entity nor its children has a `fort_weapon_component` / `fort_trace_weapon_component` (the assault rifle class we tried had 7 components and none that fires). `pistol_template` has a `fort_trace_weapon_component`. If you want it to fire, check that `GetComponent[fort_trace_weapon_component]` succeeds before using it.
- **A weapon without an owner does not fire with `BeginFire`.** Calling `BeginFire()` of `pistol_template`'s `fort_trace_weapon_component` leaves `IsFiring[]` failing. As of v43.00 you cannot build an automatic turret that makes a merely placed weapon fire from Verse.
- `AddEntities` on `class<concrete>(held_item_template){}` automatically attaches 10 components, including `item_component` and `fort_item_owner_pose_modifier_component`. The held-item pose component is attached on the item side and is not on the player's character entity.

### 8. Match the equipment slot and exclusivity index on both the Verse side and the VFX powerup device side
- Match the slot (`Socket`), exclusivity index (`ExclusivityIndex`), extra slots (`ExtraSockets`) and the powerup device used by the component that represents equipment with the device's custom Effect Socket and Exclusivity Index. VFX with the same number (only five, 0 to 4) are replaced by the later one and the earlier does not come back.
- **For equipment that occupies several slots (such as both hands), set `ExtraSockets`.** If it is empty, using the right hand does not enter the exclusivity check, it can be worn together with right-hand equipment, and one silently comes off. The fix is to put the right hand in `ExtraSockets`. Equipment spanning two slots needs both the extra slot and the powerup device (for the extra part), and if only one is empty only one hand gets it (this also happens when an unsaved reference comes back).
- How to check: build, in one batch with MCP, a table comparing the `Socket` / `ExclusivityIndex` of all equipment with the device settings.
- Things you `Pickup` directly from outside the equipment system (such as a held prop) replace the equipment-side appearance and do not come back when stowed. Before bringing it out, remove the overlapping equipment's appearance, and reattach it when stowed.
- Classic device settings come as "a value and `<name>_Override`", and if `_Override` stays off, writing the value still leaves the default ([Classic device and class designer settings](ClassicDeviceSettingsAndOverride.md)).
- For handling custom items after handing them out, such as save data, team changes, drops and holding → [Retaining, holding and drop control for custom items](CustomItemRetentionAndDrop.md).

### 9. Rarity and appearance settings (v43.00 to v43.12)
- Set the rarity of a Fortnite item by putting a value such as `FortniteRarities.Epic` into `Rarity` of its `rarity_component`. Prefer these over the `/Verse.org/SceneGraph` classes such as `epic_rarity{}`.
- An item prefab's rarity is a subobject, and the default is `RarityPrivate`. Replacing it with a subobject of the correct class (the engine's rarity class) made it settable. A reference to the standard rarity (Common) can be rejected by the project's asset reference policy.
- Standard weapon components that are `class<internal>` / `var<private>` in Verse (such as `fort_trace_weapon_component`) can be neither inherited nor overridden, so do the adjustment with "a dedicated component that remembers the prefab's initial values and applies values when the rarity changes" (an extension of section 5).

### 10. `AddItem` vs `AddItemDistribute`, and the number of hotbar slots
- `inventory_component.AddItem` puts the item only into that inventory and does not look at child inventories. `AddItemDistribute` searches child inventories too for a place. A player's inventory is split into child inventories such as weapons, building and harvesting tools.
- Whether it goes into the weapon hotbar is affected by `item_component.Categories`. An item without the `WorldItem` category goes into the weapon hotbar only when there is no other room. If it "does not show in the hotbar", check the categories.
- The number of hotbar slots can be changed with `fort_inventory_weapon_hotbar_component.SetMaxSlots(count)`. Find the component with `FindDescendantComponents` as in 2 ([Adding more weapon hotbar slots](InventorySlots.md)).

### 11. Putting a template ability (`fort_template_ability`) on an item
- The official docs give these steps in the editor. Enable Scene Graph and Custom Items and Inventory in the project settings.
- Attach `item_component` (at least one entry in `Categories`) and `fort_item_ability_component` to the item prefab.
- Add `fort_template_ability` to `fort_item_ability_component.ItemAbilities` and set `InputTrigger` (an input action asset), `TargetQuery` (`fort_self_ability_target_query` to apply to yourself) and `AbilityElements` (the sequence of effects applied together or with delays). To make it usable only while equipped, add it to `ItemEquippedAbilities`.
- Example effects: `fort_ability_status_effect_burn_point` (damage at regular intervals) and `fort_ability_status_effect_pepper_point` (movement speed up). Each effect can have `StatusEffectDuration` and `Time`.
- To grant it, pass the item entity made from the prefab to `AddItem` of the player's weapon hotbar component.
- In Verse, passing a `fort_template_ability` to `AddItemAbility` does not match the type (V3509). To do it from Verse alone, call `Use` and `Cancel` as the item is equipped and unequipped ([fort_item_ability_component](../../verse-api/Fortnite/fort_item_ability_component/README.md) has an example).
- There is also a way to attach particles to body parts from Verse alone, with no item or editor settings: put `fort_ability_particle_system_element_span` in a `fort_template_ability` and `Use` it on the character entity (seen on v44.10).

### 12. Star Wars Force powers
- According to the official docs, each power has two kinds of entity: `ForcePower<Name>_Weapon` (a weapon you pick up into the hotbar) and `ForcePower<Name>_LightsaberAugment` (usable only while a lightsaber is equipped; can be granted only from Verse). Both have `force_power_item_component` (derived from `item_component`) and `force_power_<name>_component`.
- Powers: lightning / push / pull / throw / shield / heal / training (passive: double jump and faster sprint; no item) / awareness / distraction / saber_throw. Values include `Damage`, `BuildingDamage`, `Duration`, `Cooldown`, and for shield and heal `Energy` / `DrainRate` / `RechargeRate` / `RechargeDelay`.
- Equip only one augment at a time (official recommendation). Heal restores all characters, friend or foe.
- Known issues in the official docs (as of v44.10): the awareness augment triggers only once and needs the lightsaber to be re-equipped. saber_throw does not respect its cooldown. Heal and shield augments granted from Verse start at 0 energy.
- Only usable in Star Wars projects.

### 13. `fort_item_owner_pose_modifier_component`, which changes how an item is held
- Per the official docs, it changes the owning character's stance when equipped. It is attached only to `held_item_template` (the default `EquippedPose` is the torch); adding it to another entity is a validation error. It cannot be added or removed from Verse.
- Set it with `Equipped Pose` in Details, or `SetEquippedPose` at runtime. Stowing the item restores the stance.
- The poses are five subclasses of `fort_character_pose_modifier`: `_fire_torch`, `_flashlight`, `_map`, `_consumable_small`, `_consumable_large`.

### 14. Grant items handed out by Verse after the round has started
- On v44.10, inventory is reset at round start. If you hand out immediately in `OnSimulate` or `PlayerAddedEvent`, `AddItem` returns success and the item reads as being in the hotbar, but it disappears when the round starts.
- Hand out inside the function passed to `SubscribeRoundStarted` of `Entity.GetFortRoundManager[]`. If the round has already started it is called at once. For late joiners, hand out in `PlayerAddedEvent` (only during a round), and clear the "already given" record at round start.
- For a held item (`held_item_template`), find the weapon hotbar and call `AddItem`, as in the example.

An example that gives everyone an item at round start (type-checked, v44.00; late-join handling omitted).

```verse
using { /Fortnite.com/Armory }
using { /Fortnite.com/Game }
using { /Fortnite.com/Itemization }
using { /Fortnite.com/Playspaces }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

starting_item := class<concrete>(held_item_template){}

# Where: one on an entity in the level scene
starting_item_component<public> := class<final_super>(component):

    var RoundSubscriptions : []cancelable = array{}

    OnSimulate<override>()<suspends>:void =
        if (RoundManager := Entity.GetFortRoundManager[]):
            set RoundSubscriptions = array{RoundManager.SubscribeRoundStarted(OnRoundStarted)}

    OnEndSimulation<override>():void =
        for (Subscription : RoundSubscriptions):
            Subscription.Cancel()
        set RoundSubscriptions = array{}
        (super:)OnEndSimulation()

    OnRoundStarted()<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (Player : Playspace.GetPlayers()):
                Give(Player)

    Give(Player:player):void =
        for (Hotbar : Player.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
            Added := Hotbar.AddItem(starting_item{})
            if (not Added.GetSuccess[]):
                Print("Could not give the item")
```

## Anti-patterns
- Using the class's starting items together with Verse granting.
- Not setting `ExtraSockets` on equipment that occupies multiple slots such as both hands.
- Reapplying the class every round.
- Handing out items while leaving `AllowMergeItems` at its default.

## Related
- [Retaining, holding and drop control for custom items](CustomItemRetentionAndDrop.md)
- [Classic device and class designer settings](ClassicDeviceSettingsAndOverride.md)
- [API migration when updating UEFN versions](ApiVersionMigration.md)
