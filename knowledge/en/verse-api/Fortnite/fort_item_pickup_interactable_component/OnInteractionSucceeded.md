# fort_item_pickup_interactable_component.OnInteractionSucceeded

> Summary: fort_item_pickup_interactable_component.OnInteractionSucceeded
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
OnInteractionSucceeded<protected>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- `<protected>`: can be called only from inside a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior summary
- Calling `Succeed[P]` from Verse failed because the player had not started an interaction, and the item went nowhere. Succeed only works on an "agent that is interacting" (digest).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Succeed[P] (treated as picked up) on the pickup of a held item placed in the world → the inventory the item went into` → `succeed=fail itemNowIn=none`

## Notes
- `<protected>`. Can only be called from a subclass
