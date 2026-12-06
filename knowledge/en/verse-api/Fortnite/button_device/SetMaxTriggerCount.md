# button_device.SetMaxTriggerCount

> Summary: Sets the maximum amount of times this button can be interacted with before it will be disabled. * `MaxCount` must be between `0` and `10000`. * `0` indicates no limit on trigger count.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the maximum amount of times this button can be interacted with before it will be disabled.
# * `MaxCount` must be between `0` and `10000`.
# * `0` indicates no limit on trigger count.
SetMaxTriggerCount<public>(MaxCount:int):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- `MaxCount` is 0 to 10000
