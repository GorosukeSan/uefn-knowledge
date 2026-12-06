# fort_down_but_not_out_component.SetRevivable

> Summary: fort_down_but_not_out_component.SetRevivable
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetRevivable<native><public>(NewRevivable:logic)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_down_but_not_out_component.SetRevivable(false) → read Revivable back → restore` → `before=t afterSet=f restored=t`
