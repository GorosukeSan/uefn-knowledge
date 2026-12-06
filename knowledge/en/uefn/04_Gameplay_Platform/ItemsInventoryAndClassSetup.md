# Granting items, inventory, class setup and equipment VFX

> Summary: How to hand out starting items and take them back, preventing loss or double distribution caused by class switching, how to build Scene Graph items, equipment VFX attached to a character, and changing values of standard components that cannot be inherited. Mismatched equipment slots and exclusivity indexes, and rarity settings, are also here.
> Applies to: UEFN v43.00 | Confidence: Partially verified (items seen on v43.12 carry that version; each section carries its own marker)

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
- Pickup is judged by whether the result of `ChangeInventoryEvent.Await()` is Some (went into an inventory) or None (went to the world).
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
- In v43.00 `<final>` was removed from the `Items` / `Weapons` entity classes, so they can be inherited. Creating `class(<weapon class>){}` and calling `AddEntities` worked (Partially verified (v43.00)).
  - However, depending on the kind, neither the entity nor its children has a `fort_weapon_component` / `fort_trace_weapon_component` (the assault rifle class we tried had 7 components and none that fires). `pistol_template` has a `fort_trace_weapon_component`. If you want it to fire, check that `GetComponent[fort_trace_weapon_component]` succeeds before using it.
- **A weapon without an owner does not fire with `BeginFire`.** Calling `BeginFire()` of `pistol_template`'s `fort_trace_weapon_component` leaves `IsFiring[]` failing (Partially verified (v43.00)). As of v43.00 you cannot build an automatic turret that makes a merely placed weapon fire from Verse. Whether it fires when held by a player or NPC is Unverified.
- `AddEntities` on `class<concrete>(held_item_template){}` automatically attaches 10 components, including `item_component` and `fort_item_owner_pose_modifier_component`. The held-item pose component is attached on the item side and is not on the player's character entity (Partially verified (v43.00)). How the pose changes when held is Unverified as of v43.00.

### 8. Match the equipment slot and exclusivity index on both the Verse side and the VFX powerup device side (Partially verified (v43.12): compared by reading device settings)
- Match the slot (`Socket`), exclusivity index (`ExclusivityIndex`), extra slots (`ExtraSockets`) and the powerup device used by the component that represents equipment with the device's custom Effect Socket and Exclusivity Index. VFX with the same number (only five, 0 to 4) are replaced by the later one and the earlier does not come back. Example assignment: 0 = center, 1 = head, 2 = left hand, 3 = right hand.
- **For equipment that occupies several slots (such as ribbons on both hands), set `ExtraSockets`.** If it is empty, using the right hand does not enter the exclusivity check, it can be worn together with right-hand equipment, and one silently comes off. The fix is to put the right hand in `ExtraSockets`. Equipment spanning two slots needs both the extra slot and the powerup device (for the extra part), and if only one is empty only one hand gets it (this also happens when an unsaved reference comes back).
- How to check: build, in one batch with MCP, a table comparing the `Socket` / `ExclusivityIndex` of all equipment with the device settings. There was also a case where a check device had the same exclusivity index 0 as the center equipment.
- In a design where purchasing automatically activates (equips) the item and the only way to remove it is "Remove" in the inventory menu, equipment not in a menu category "cannot be removed while worn".
- Things you `Pickup` directly from outside the equipment system (such as a held prop) replace the equipment-side appearance and do not come back when stowed. The prop's number was the same as the right-hand equipment (3) and collided. Before bringing it out, remove the overlapping equipment's appearance, and reattach it when stowed.
- Classic device settings come as "a value and `<name>_Override`", and if `_Override` stays off, writing the value still leaves the default ([ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)).
- For handling custom items after handing them out, such as save data, team changes, drops and holding → [CustomItemRetentionAndDrop](CustomItemRetentionAndDrop.md).

### 9. Rarity and appearance settings (v43.00 to v43.12)
- The value of `rarity_component` is a constant on the Fortnite side, not a Verse class. Confirm the type in the digest and read and write the constant first (code that treated it as a Verse class disagreed with the actual values).
- An item prefab's rarity is a subobject, and the default is `RarityPrivate`. Replacing it with a subobject of the correct class (the engine's rarity class) made it settable (applied to several prefabs; Partially verified). A reference to the standard rarity (Common) can be rejected by the project's asset reference policy.
- Standard weapon components that are `class<internal>` / `var<private>` in Verse (such as `fort_trace_weapon_component`) can be neither inherited nor overridden, and adjustment was done with "a dedicated component that remembers the prefab's initial values and applies values when the rarity changes" (an extension of section 5).

## Anti-patterns
- Using the class's starting items together with Verse granting.
- Not setting `ExtraSockets` on equipment that occupies multiple slots such as both hands.
- Reapplying the class every round.
- Handing out items while leaving `AllowMergeItems` at its default.

## Related
- [CustomItemRetentionAndDrop](CustomItemRetentionAndDrop.md)
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)
- [ApiVersionMigration](ApiVersionMigration.md)
