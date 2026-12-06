# timer_device.CompleteForAll

> Summary: Completes the timer for all `agent`s.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Completes the timer for all `agent`s.
CompleteForAll<public>(Agent:agent):void = external {}

# Completes the timer for all `agent`s.
CompleteForAll<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Start → CompleteForAll → count of SuccessEvent` → `successEvents=1 activeAfter=10.000000`
