# text_justification

> Summary: Text justification values: Left: Justify the text logically to the left based on current culture. Center: Justify the text in the center. Right: Justify the text logically to the right based on current culture. The Left and Right value will flip when the local culture is right-to-left.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Text justification values:
# Left: Justify the text logically to the left based on current culture.
# Center: Justify the text in the center.
# Right: Justify the text logically to the right based on current culture.
# The Left and Right value will flip when the local culture is right-to-left.
text_justification<native><public> := enum:
    Left
    Center
    Right
    InvariantLeft
    InvariantRight
```

## Specification (declarations)
- The default is `Left` (in the editor: `GetJustification` of a text with nothing specified is `Left`).
- Created with `DefaultJustification := Right`, `GetJustification` is `Right` (in the editor).
- Reading `GetJustification` after `SetJustification(InvariantRight)` returns `Right` (in the editor). Invariant values are folded into `Left` / `Right` on read. You cannot distinguish `InvariantRight` from the value read back.
