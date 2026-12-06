# fort_locomotion_component.SetJogSpeed

> Summary: fort_locomotion_component.SetJogSpeed
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetJogSpeed<native><public>(NewJogSpeed:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_locomotion_component.SetJogSpeed(234.0) → read back JogSpeed → restore` → `before=350.000000 afterSet=234.000000 restored=350.000000`
