# fort_item_pickup_interactable_component

> Summary: Place this component onto an entity to allow it to be added to an agent inventory on interaction. The owning entity should have an item_component and a mesh_component. This component expects the interacting agent to have a subentity with an inventory_component.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Itemization`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4040}
# Place this component onto an entity to allow it to be added to an agent inventory on interaction. The owning entity should have an item_component and a mesh_component. This component expects the interacting agent to have a subentity with an inventory_component.
fort_item_pickup_interactable_component<native><public> := class(basic_interactable_component):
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
