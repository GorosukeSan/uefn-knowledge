# sidekick_mood

> Summary: A Sidekick's mood. It changes how the Sidekick stands and moves.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## How to use it
Put one in `MoodOverride` on [sidekick_component](../sidekick_component/README.md) to hold that mood. This keeps the Sidekick ready to fight during a boss battle.

(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }

SetBossMood(Sidekick:sidekick_component, IsBossFight:logic):void =
    if (IsBossFight?):
        set Sidekick.MoodOverride = option{sidekick_mood.Combat}
    else:
        # Back to automatic
        set Sidekick.MoodOverride = false
```

## Behavior and notes
More values may be added to this enum, so include a `_` branch in `case`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Sidekicks have a mood that modifies their animations to suit that mood.
# This is the list of currently supported moods.
sidekick_mood<native><public> := enum<open>:
    Neutral
    Combat
    Worried
    Bored
```

## Values
| Value | Meaning |
| --- | --- |
| `Neutral` | Neutral |
| `Combat` | In combat |
| `Worried` | Worried |
| `Bored` | Bored |

## Related
- [sidekick_component](../sidekick_component/README.md)
