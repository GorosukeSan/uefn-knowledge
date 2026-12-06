# fort_hurdle_component.SetAutoHurdle

> Summary: fort_hurdle_component.SetAutoHurdle
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetAutoHurdle<native><public>(NewAutoHurdle:logic)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_hurdle_component.SetAutoHurdle(true) → read AutoHurdle back → restore` → `before=f afterSet=t restored=f`
