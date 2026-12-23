# fort_item_pickup_interactable_component.Disable

> Summary: fort_item_pickup_interactable_component.Disable
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
Disable<override>():void = external {}
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsEnabled and Succeed[P] on a Disabled pickup (can it be picked up?)` → `disabled isEnabled=f succeed=fail itemIn=none`
