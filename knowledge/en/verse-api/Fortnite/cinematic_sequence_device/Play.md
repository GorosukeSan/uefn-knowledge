# cinematic_sequence_device.Play

> Summary: Plays the sequence. This will only work when the device is set to *Everyone*
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Plays the sequence. This will only work when the device is set to *Everyone*
Play<public>():void = external {}

# Plays the sequence. An instigating 'Agent' is required when the device is set to anything except *Everyone*.
Play<public>(Agent:agent):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Play() → position after 0.5 seconds, Play(P) → position after 0.5 seconds` → `play(): time=NaN frame=0 rate=1.000000 | play(P) called: time=NaN frame=0 rate=1.000000`

## Notes
- Works only with the *Everyone* setting
