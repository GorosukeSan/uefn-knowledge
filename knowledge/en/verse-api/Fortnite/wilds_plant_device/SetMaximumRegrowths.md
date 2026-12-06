# wilds_plant_device.SetMaximumRegrowths

> Summary: Sets how many times the plant can regrow after launching a projectile or being destroyed. * This applies across the device’s entire lifetime and is unaffected by *Enable* and *Disable*. * This value is clamped.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets how many times the plant can regrow after launching a projectile or being destroyed.
# * This applies across the device’s entire lifetime and is unaffected by *Enable* and *Disable*.
# * This value is clamped.
SetMaximumRegrowths<public>(MaximumRegrowths:int):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- The value is clamped to the range.
