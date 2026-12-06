# cinematic_sequence_device.PlayReverse

> Summary: Plays the sequence in reverse. This will only work when the device is set to *Everyone*
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Plays the sequence in reverse. This will only work when the device is set to *Everyone*
PlayReverse<public>():void = external {}

# Plays the sequence in reverse. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
PlayReverse<public>(Agent:agent):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Place at the end, PlayReverse → position after 0.5 seconds` → `start=NaN 0.5sAfterReverse=NaN`

## Notes
- Works only with the *Everyone* setting
