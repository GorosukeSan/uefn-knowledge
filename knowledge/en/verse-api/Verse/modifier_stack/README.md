# modifier_stack

> Summary: Modifier stacks provide an ordered application of modifiers.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
# Modifier stacks provide an ordered application of modifiers.
modifier_stack<native><public>(t:type) := class(modifier(t)):
```

- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)

## Functions
| Function | Description (digest) |
| --- | --- |
| [Verse_modifier_stack_Variance_Inherited](Verse_modifier_stack_Variance_Inherited.md) |  |
| [Verse_modifier_stack_Variance](Verse_modifier_stack_Variance.md) |  |
| [Evaluate](Evaluate.md) | Returns a t which is the input evaluated against each modifier in the stack, executed in stack order. |
| [AddModifier](AddModifier.md) | Add a Modifier to the end of the stack, so it is evaluated after all existing modifiers. Returns a cancelable which can |

## Notes
- Experimental (`@experimental`) feature.
