# slider_regular.OnValueChanged

> Summary: Subscribable event that fires when the value of the slider has changed.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Subscribable event that fires when the value of the slider has changed.
OnValueChanged<public>():listenable(widget_message) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetValue(4) on a slider shown on screen → number of OnValueChanged` → `eventsAfterSetValue=0`
