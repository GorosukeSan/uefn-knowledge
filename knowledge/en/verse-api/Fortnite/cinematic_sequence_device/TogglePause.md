# cinematic_sequence_device.TogglePause

> Summary: Toggles between `Play` and `Stop`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Toggles between `Play` and `Stop`.
TogglePause<public>():void = external {}

# Toggles between `Play` and `Stop`. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
TogglePause<public>(Agent:agent):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Play → TogglePause → 0.3 seconds → TogglePause → 0.3 seconds` → `toggle1=NaN->NaN (0.3s) toggle2 after0.3s=NaN`
