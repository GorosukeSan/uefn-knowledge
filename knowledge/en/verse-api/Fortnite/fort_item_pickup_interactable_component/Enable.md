# fort_item_pickup_interactable_component.Enable

> Summary: fort_item_pickup_interactable_component.Enable
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
Enable<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; the activation event and the change of CanInteract): `Attach to a cube entity → CanInteract → Disable → CanInteract → Enable → DisableItemInteraction → CanInteract → EnableItemInteraction → CanInteract → remove. The order of overrides called` → `can=1 disable=0 enable=1 itemOff=0(enabled=0) itemOn=1 inventory=1 log=added,enable,enable,removing`
