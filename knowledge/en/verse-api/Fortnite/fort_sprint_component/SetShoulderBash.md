# fort_sprint_component.SetShoulderBash

> Summary: fort_sprint_component.SetShoulderBash
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetShoulderBash<native><public>(NewShoulderBash:logic)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_sprint_component.SetShoulderBash(false) → read back ShoulderBash → restore` → `before=t afterSet=f restored=t`
