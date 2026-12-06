# fort_slide_component.SetSlideKick

> Summary: fort_slide_component.SetSlideKick
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
SetSlideKick<native><public>(NewSlideKick:logic)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `fort_slide_component.SetSlideKick(false) → read SlideKick back → restore` → `before=t afterSet=f restored=t`
