# item_component.Drop

> Summary: Takes an item out of its inventory and puts it in the world as a pickup. Use it to scatter a defeated player's items, take equipment away, or place a reward on the ground.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
# Removes the item from its inventory and places it in the simulation world. Works on orphaned items i.e. outside the world or any inventory.
# Fails if the item is already a pickup. The transform of the item will not be altered except to unparent it from any inventory.
(/UnrealEngine.com/Itemization/item_component:)Drop<native><public>()<transacts><decides>:void

# Removes the item from its inventory and places it in the simulation world. Works on orphaned items i.e. outside the world or any inventory.
# Fails if the item is already in the world. The transform of the dropped item will be set to WorldTransform.
(/UnrealEngine.com/Itemization/item_component:)Drop<native><public>(WorldTransform:(/Verse.org/SpatialMath:)transform)<transacts><decides>:void
```

## How to use it
`Drop[]` keeps the current position, and `Drop[Transform]` puts the item at the transform you pass. This trap lines up the weapons of whoever enters at their feet.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Drops the weapons of whoever enters the trap, spaced 1 m apart
disarm_trap_device := class(creative_device):
    @editable
    Trap:volume_device = volume_device{}

    OnBegin<override>()<suspends>:void =
        Trap.AgentEntersEvent.Subscribe(OnEnter)

    OnEnter(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            Feet := Character.GetGlobalTransform().Translation
            for (Hotbar : Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
                DropAll(Hotbar, Feet)

    DropAll(Hotbar:fort_inventory_weapon_hotbar_component, Feet:vector3):void =
        for:
            Index -> ItemEntity : Hotbar.GetItems()
            Item := ItemEntity.GetComponent[item_component]
        do:
            Place := transform{Translation := Feet + vector3{Left := 100.0 * (Index + 1)}}
            if (Item.Drop[Place]) {}
```

It also works on an item that is in no inventory, so it is how you first bring an item created in Verse into the world.

## Items dropped close together merge
Dropping the same stackable item repeatedly in one area merges it into one pile and shifts its position (v43.10). To show each one, leave space between them, or add them to the scene with `AddEntities` and place them with `SetGlobalTransform`.

## Do not rely on failure
The comment in the declaration says it fails for an item already in the world. On v44.00, calling `Drop[]` again on an item just dropped succeeded. To check whether the item is still being carried, use `GetParentInventory[]`.

This function also does not stop players from dropping items themselves. See [keeping and dropping items](../../../uefn/04_Gameplay_Platform/CustomItemRetentionAndDrop.md) for items that cannot be dropped.

## Related
- [item_component](README.md)
- [Building custom items](../../../uefn/02_SceneGraphDesign/SceneGraphItemPatterns.md)
