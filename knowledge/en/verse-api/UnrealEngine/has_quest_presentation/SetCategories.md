# has_quest_presentation.SetCategories

> Summary: Sets `Categories` and refreshes this quest in the quest UI; an unchanged write does nothing.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Progression`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Sets `Categories` and refreshes this quest in the quest UI; an unchanged write does nothing.
SetCategories<final><native_callable><public>(InCategories:[]quest_category)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<final>`: cannot be overridden in a derived class
