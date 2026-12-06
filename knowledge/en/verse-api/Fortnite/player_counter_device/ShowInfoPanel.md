# player_counter_device.ShowInfoPanel

> Summary: Show this device in the world as an info panel showing Current + Required player counts.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Show this device in the world as an info panel showing Current + Required player counts.
ShowInfoPanel<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ShowInfoPanel → IsShowingInfoPanel[]` → `showing=true`
