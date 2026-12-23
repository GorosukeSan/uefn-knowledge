# has_quest_presentation.SetCategories

> Summary: Sets `Categories` and refreshes this quest in the quest UI; an unchanged write does nothing.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Sets `Categories` and refreshes this quest in the quest UI; an unchanged write does nothing.
SetCategories<final><native_callable><public>(InCategories:[]quest_category)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Quest implementing has_quest_presentation: SetShowNotification, SetAllowFavorite, SetCategories → read back → restore` → `000 -> 112 -> 000 (notify,favorite,categories)`

## Example
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Categorize(Q:has_quest_presentation, Categories:[]quest_category)<transacts>:void =
    Q.SetCategories(Categories)
```
