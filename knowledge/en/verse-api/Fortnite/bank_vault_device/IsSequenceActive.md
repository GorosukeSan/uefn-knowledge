# bank_vault_device.IsSequenceActive

> Summary: Whether the vault sequence is currently active and not paused.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Whether the vault sequence is currently active and not paused.
IsSequenceActive<override>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- v44.00: `IsSequenceActive[] before and after StartSequence` → `beforeStart=false afterStart=true`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Succeeds if the sequence is in progress (not paused).
issequenceactive_example := class(creative_device):
    @editable
    Target:bank_vault_device = bank_vault_device{}

    OnBegin<override>()<suspends>:void =
        if (Target.IsSequenceActive[]):
            Print("IsSequenceActive succeeded")
        else:
            Print("IsSequenceActive failed")
```
