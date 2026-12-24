# fort_item_pickup_interactable_component
> Summary: Lets players pick up an item in the world by walking up and interacting with it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Itemization`

## When to use it
Use it to place your own item on a floor or shelf and let players take it. The same entity needs an [item_component](../../UnrealEngine/item_component/README.md), which makes it an item, and a `mesh_component` to look at and aim for. `held_item_template` already comes with this pickup component.

It does not fit things you collect by touching, such as coins. For those, detect the player entering an area and hand the item over yourself.

## How to use it
An item in a display case that cannot be taken until the lock opens.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Attach this to the same entity as the item
locked_item_component<public> := class<final_super>(component):
    # Remembered so that re-entering the scene does not lock it again
    var IsUnlocked:logic = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if:
            not IsUnlocked?
            Pickup := Entity.GetComponent[fort_item_pickup_interactable_component]
        then:
            Pickup.Disable()

    # Call this when the lock opens
    Unlock<public>():void =
        set IsUnlocked = true
        if (Pickup := Entity.GetComponent[fort_item_pickup_interactable_component]):
            Pickup.Enable()
```

After `Disable`, `CanInteract` fails and the item cannot be picked up; `Enable` restores it. `CanInteract` also fails while the item is in an inventory, so nobody can take it from a player's hands (v44.00).

## Behavior and notes
### Doing something after the pickup
To play a sound on pickup, for example, override `OnInteractionSucceeded` in a derived class. Call `(super:)OnInteractionSucceeded(Agent)` in it too, so the original processing stays.

If you only want to know from outside that the item was taken, subscribing to `ChangeInventoryEvent` of the `item_component` avoids a derived class.

### Code cannot make a player pick it up
`Succeed[Agent]` fails unless that player has started the interaction, and the item goes nowhere (v44.00). To simply hand over an item, find the player's [weapon hotbar](../fort_inventory_weapon_hotbar_component/README.md) or another inventory and call `AddItem`.

### Adding conditions in a derived class
Override `CanInteract` to add a condition. `EnableItemInteraction` and `DisableItemInteraction` are switches for use inside derived classes. They changed the result of `CanInteract` in the same way as `Enable` and `Disable` (v44.00).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4040}
# Place this component onto an entity to allow it to be added to an agent inventory on interaction. The owning entity should have an item_component and a mesh_component. This component expects the interacting agent to have a subentity with an inventory_component.
fort_item_pickup_interactable_component<native><public> := class(basic_interactable_component):
    OnAddedToScene<override>():void = external {}

    OnRemovingFromScene<override>():void = external {}

    Enable<override>():void = external {}

    Disable<override>():void = external {}

    CanInteract<native><override>(Agent:agent)<decides><reads>:void

    EnableItemInteraction<protected>():void = external {}

    DisableItemInteraction<protected>():void = external {}

    OnInteractionSucceeded<protected>(Agent:agent):void = external {}

    GetInteractorInventory<public>(Agent:agent)<transacts><decides>:inventory_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4040}` (usable in projects uploaded with v40.40 or later)

## Functions
| Function | Description |
| --- | --- |
| `Enable`, `Disable` | Turn picking up on and off. |
| `CanInteract` | Succeeds if the player can pick it up now. |
| `GetInteractorInventory` | Returns the inventory of the player that receives the item. Fails if there is none. |
| `OnInteractionSucceeded` | Called when the interaction succeeds. Override it in a derived class. |
| `EnableItemInteraction`, `DisableItemInteraction` | Turn picking up on and off from inside a derived class. |
| `OnAddedToScene`, `OnRemovingFromScene` | Handle entering and leaving the scene. |

## Related
- [Item design (the smallest item you can pick up)](../../../uefn/02_SceneGraphDesign/SceneGraphItemPatterns.md)
- [basic_interactable_component](../../Verse/basic_interactable_component/README.md)
