# fort_swim_component.SetSwimSpeed

> Summary: fort_swim_component.SetSwimSpeed
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetSwimSpeed<native><public>(NewSwimSpeed:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_swim_component.SetSwimSpeed(450.0) → read back SwimSpeed → restore` → `before=300.000000 afterSet=450.000000 restored=300.000000`
