# diagnostic

> Summary: An opaque diagnostic message that only shows up in diagnostic logs. The format of the diagnostic may change at any time without warning and may not be inspected by Verse code.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@predicts_compatible
# An opaque diagnostic message that only shows up in diagnostic logs. The format of the diagnostic may change at any time without warning and may not be inspected by Verse code.
diagnostic<native><public> := class<computes><epic_internal>:
```

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Print ToDiagnostic(1) + ToDiagnostic("two") + " three"` → `printed`
