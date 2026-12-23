# modifier_stack

> Summary: Modifier stacks provide an ordered application of modifiers.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
# Modifier stacks provide an ordered application of modifiers.
modifier_stack<native><public>(t:type) := class(modifier(t)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/Verse/modifier_stack:)Verse_modifier_stack_Variance_Inherited<private>(:t):tuple(t) = external {}

    (/Verse.org/Verse/modifier_stack:)Verse_modifier_stack_Variance<private>(:t, :t, :t, :t, :t):tuple(t, t, t, t, t) = external {}

    # Returns a t which is the input evaluated against each modifier in the stack, executed in stack order.
    Evaluate<override>(InValue:t)<reads>:t = external {}

    # Add a Modifier to the end of the stack, so it is evaluated after all existing modifiers.
    # Returns a cancelable which can be used to remove Modifier from the stack.
    AddModifier<public>(Modifier:modifier(t))<transacts>:cancelable = external {}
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
- Official docs (https://dev.epicgames.com/documentation/fortnite/build-reusable-steps-with-the-modifier-stack-api-in-fortnite ; not tested in the editor): there is no way to insert a modifier into the middle or front of a stack. Cancel the modifiers you want after it and stack them again after the new one (keep the cancelables for Cancel in an array). `AddModifier` always appends at the end. Nothing replaces the canceled ones, and the remaining modifiers are evaluated as they are.
