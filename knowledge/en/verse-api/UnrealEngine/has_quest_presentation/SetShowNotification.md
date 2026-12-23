# has_quest_presentation.SetShowNotification

> Summary: Sets `ShowNotification` and refreshes this quest in the quest UI; an unchanged write does nothing.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Sets `ShowNotification` and refreshes this quest in the quest UI; an unchanged write does nothing.
SetShowNotification<final><native_callable><public>(InShowNotification:logic)<transacts>:void = external {}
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

Quiet(Q:has_quest_presentation)<transacts>:void =
    Q.SetShowNotification(false)
```
