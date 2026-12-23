# text_base.SetJustification

> Summary: Sets the text justification in the widget.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the text justification in the widget.
SetJustification<native><public>(InJustification:text_justification):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Set Center without adding to the screen, set InvariantRight on screen, and read it back` → `offScreen(Center)=Center onScreen(InvariantRight)=Right`
- Partially verified (v44.00, in the editor): screen: in a slot of width 600, it stayed on the left even with Right (wrapping / width conditions not verified)

## Specification (declarations)
- In the editor: setting `Center`, `Center` was read. Setting `InvariantRight`, the read back is `Right`. The Invariant kinds read as `Left` / `Right`.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Center(Text:text_base):void =
    Text.SetJustification(text_justification.Center)
```
