# elimination_feed_device.Activate

> Summary: Activates this device. `Agent` is used as the instigator of the action.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Activates this device. `Agent` is used as the instigator of the action.
Activate<public>(Agent:agent):void = external {}

# Activates this device.
# Requires *Activated by Team / Class* be set to `All`.
Activate<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
