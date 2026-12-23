# fort_item_pickup_interactable_component.OnAddedToScene

> Summary: fort_item_pickup_interactable_component.OnAddedToScene
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
OnAddedToScene<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Attach to a cube entity → CanInteract → Disable → CanInteract → Enable → DisableItemInteraction → CanInteract → EnableItemInteraction → CanInteract → remove. The order of overrides called` → `can=1 disable=0 enable=1 itemOff=0(enabled=0) itemOn=1 inventory=1 log=added,enable,enable,removing`
