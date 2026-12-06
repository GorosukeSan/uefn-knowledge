# cinematic_sequence_device.Pause

> Summary: Pauses the sequence.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Pauses the sequence.
Pause<public>():void = external {}

# Pauses the sequence. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
Pause<public>(Agent:agent):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Play → Pause → position after 0.5 seconds` → `atPause=NaN 0.5sLater=NaN`
