# text_overflow_policy

> Summary: Text overflow policy values: Clip: Overflowing text will be clipped. Ellipsis: Overflowing text will be replaced with an ellipsis.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Text overflow policy values:
# Clip: Overflowing text will be clipped.
# Ellipsis: Overflowing text will be replaced with an ellipsis.
text_overflow_policy<native><public> := enum:
    Clip
    Ellipsis
```

## Specification (declarations)
- The default is `Clip` (in the editor: `GetOverflowPolicy` of a text with nothing specified is `Clip`).
- Created with `DefaultOverflowPolicy := Ellipsis`, `GetOverflowPolicy` is `Ellipsis` (in the editor). You can change it `Ellipsis` → `Clip` with `SetOverflowPolicy` and read it back (in the editor).
