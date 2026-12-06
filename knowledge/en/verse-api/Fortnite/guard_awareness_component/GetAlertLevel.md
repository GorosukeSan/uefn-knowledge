# guard_awareness_component.GetAlertLevel

> Summary: Get the current alert level for a specific target.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Get the current alert level for a specific target.
GetAlertLevel<native><public>(Target:entity)<reads>:guard_alert_level
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
