# rng_device.Activate

> Summary: Randomly generate a number between *Value Limit 1* and *Value Limit 2*. * If the number is >= *Winning Value* then `WinEvent` is fired. * If the number is < *Winning Value* then `LoseEvent` is fired. * If the number = minimum then `RolledMinEvent` is fired. * If the number = maximum then `RolledMaxEvent` is fired. * `Agent` is used as the Instigator of the roll event.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Randomly generate a number between *Value Limit 1* and *Value Limit 2*.
# * If the number is >= *Winning Value* then `WinEvent` is fired.
# * If the number is < *Winning Value* then `LoseEvent` is fired.
# * If the number = minimum then `RolledMinEvent` is fired.
# * If the number = maximum then `RolledMaxEvent` is fired.
# * `Agent` is used as the Instigator of the roll event.
Activate<public>(Agent:agent):void = external {}

# Randomly roll a number within the configured min + max value range.
# * If the number is >= *Winning Value* then `WinEvent` is fired.
# * If the number is < *Winning Value* then `LoseEvent` is fired.
# * If the number = minimum then `RolledMinEvent` is fired.
# * If the number = maximum then `RolledMaxEvent` is fired.
Activate<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
