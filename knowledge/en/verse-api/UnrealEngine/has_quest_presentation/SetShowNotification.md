# has_quest_presentation.SetShowNotification

> Summary: Sets `ShowNotification` and refreshes this quest in the quest UI; an unchanged write does nothing.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Progression`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Sets `ShowNotification` and refreshes this quest in the quest UI; an unchanged write does nothing.
SetShowNotification<final><native_callable><public>(InShowNotification:logic)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<final>`: cannot be overridden in a derived class
