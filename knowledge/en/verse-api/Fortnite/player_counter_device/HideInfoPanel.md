# player_counter_device.HideInfoPanel

> Summary: Hide this device info panel from the world.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Hide this device info panel from the world.
HideInfoPanel<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ShowInfoPanel → HideInfoPanel → IsShowingInfoPanel[]` → `showing=false`
