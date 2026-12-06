# audio_player_device.Stop

> Summary: Stops any audio playing from this device for `Agent`. This can only be used when the device is set to be *Heard by Instigator*.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Stops any audio playing from this device for `Agent`. This can only be used when the device is set to be *Heard by Instigator*.
Stop<public>(Agent:agent):void = external {}

# Stops any audio playing from this device.
Stop<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- The `Agent` variant works only with the *Heard by Instigator* setting
