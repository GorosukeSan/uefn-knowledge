# text_base.GetOverflowPolicy

> Summary: Gets the policy that determine what happens when the text is longer than its allowed length.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Gets the policy that determine what happens when the text is longer than its allowed length.
GetOverflowPolicy<native><public>():text_overflow_policy
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetOverflowPolicy with the default / DefaultOverflowPolicy := Ellipsis` → `default=Clip defaultEllipsis=Ellipsis`

## Specification (declarations)
- In the editor: the default is `Clip`. Created with `DefaultOverflowPolicy := Ellipsis`, it is `Ellipsis`.
- In the editor: the value of `SetOverflowPolicy` can be read as is.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Clips(Text:text_base):logic =
    Policy := Text.GetOverflowPolicy()
    if (Policy = text_overflow_policy.Clip):
        true
    else:
        false
```
