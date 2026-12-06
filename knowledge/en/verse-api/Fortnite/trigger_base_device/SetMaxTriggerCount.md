# trigger_base_device.SetMaxTriggerCount

> Summary: Sets the maximum amount of times this device can trigger. * `0` can be used to indicate no limit on trigger count. * `MaxCount` is clamped between [0,20].
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the maximum amount of times this device can trigger.
# * `0` can be used to indicate no limit on trigger count.
# * `MaxCount` is clamped between [0,20].
SetMaxTriggerCount<public>(MaxCount:int):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v43.12, in the editor): `SetMaxTriggerCount(2) → Trigger → remaining count, set back to 0` → `max=2 remaining=2->1 unlimitedRemaining=0`
