# cinematic_sequence_device.Stop

> Summary: Stops the sequence.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Stops the sequence.
Stop<public>():void = external {}

# Stops the sequence. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
Stop<public>(Agent:agent):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Play → subscribe to StoppedEvent and Stop` → `stoppedEvents=0 time=NaN frame=0 rate=1.000000`
