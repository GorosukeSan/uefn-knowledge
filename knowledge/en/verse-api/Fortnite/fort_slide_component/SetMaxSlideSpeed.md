# fort_slide_component.SetMaxSlideSpeed

> Summary: fort_slide_component.SetMaxSlideSpeed
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetMaxSlideSpeed<native><public>(NewMaxSlideSpeed:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_slide_component.SetMaxSlideSpeed(1600.0) → read back MaxSlideSpeed → restore` → `before=1200.000000 afterSet=1600.000000 restored=1200.000000`
