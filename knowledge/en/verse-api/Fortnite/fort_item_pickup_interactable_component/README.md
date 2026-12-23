# fort_item_pickup_interactable_component

> Summary: Place this component onto an entity to allow it to be added to an agent inventory on interaction. The owning entity should have an item_component and a mesh_component. This component expects the interacting agent to have a subentity with an inventory_component.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Itemization`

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
| Function | Description (digest) |
| --- | --- |
| [OnAddedToScene](OnAddedToScene.md) |  |
| [OnRemovingFromScene](OnRemovingFromScene.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [CanInteract](CanInteract.md) |  |
| [EnableItemInteraction](EnableItemInteraction.md) |  |
| [DisableItemInteraction](DisableItemInteraction.md) |  |
| [OnInteractionSucceeded](OnInteractionSucceeded.md) |  |
| [GetInteractorInventory](GetInteractorInventory.md) |  |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Defaults of the pickup of held_item_template (Cooldown / InteractableDuration / SuccessLimit)` → `default enabledBeforeScene=f cooldown=none duration=none successLimit=none interacting=0`
