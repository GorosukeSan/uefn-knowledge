# text_base.SetOverflowPolicy

> Summary: Sets the policy that determine what happens when the text is longer than its allowed length.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the policy that determine what happens when the text is longer than its allowed length.
SetOverflowPolicy<native><public>(InOverflowPolicy:text_overflow_policy):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Set Ellipsis without adding to the screen, set Clip on screen and read it` → `offScreen(Ellipsis)=Ellipsis onScreen(Clip)=Clip`
- Partially verified (v44.00, in the editor): screen: in a slot of width 200, it was not truncated even with Ellipsis and overflowed (condition not verified)

## Specification (declarations)
- In the editor: `Ellipsis` could be set and read back even without being added to the screen. It could also be read back after returning to `Clip` on screen.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Ellipsize(Text:text_base):void =
    Text.SetOverflowPolicy(text_overflow_policy.Ellipsis)
```
