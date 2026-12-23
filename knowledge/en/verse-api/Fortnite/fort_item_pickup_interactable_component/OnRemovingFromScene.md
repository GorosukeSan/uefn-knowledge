# fort_item_pickup_interactable_component.OnRemovingFromScene

> Summary: fort_item_pickup_interactable_component.OnRemovingFromScene
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
OnRemovingFromScene<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Attach to a cube entity → CanInteract → Disable → CanInteract → Enable → DisableItemInteraction → CanInteract → EnableItemInteraction → CanInteract → remove. The order of overrides called` → `can=1 disable=0 enable=1 itemOff=0(enabled=0) itemOn=1 inventory=1 log=added,enable,enable,removing`
