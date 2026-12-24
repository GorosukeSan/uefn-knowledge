# sidekick_reaction

> Summary: The reactions you can ask a Sidekick to play.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## How to use it
Pass one to `PlayReaction[]` on [sidekick_component](../sidekick_component/README.md). It fails for a reaction that Sidekick cannot do. This falls back to a happy one if dancing is not possible.

(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }

Celebrate(Sidekick:sidekick_component)<transacts><decides>:void =
    Sidekick.PlayReaction[sidekick_reaction.Dance] or Sidekick.PlayReaction[sidekick_reaction.Happy]
```

## Behavior and notes
More values may be added to this enum, so include a `_` branch in `case`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# The set of available reactions that can be played on the Sidekick
sidekick_reaction<native><public> := enum<open>:
    Happy
    Dance
    Emote
    Angry
    Worried
    Attack
    HitReact
    Sleeping
    Eat
```

## Values
| Value | Meaning |
| --- | --- |
| `Happy` | Happy |
| `Dance` | Dance |
| `Emote` | Emote |
| `Angry` | Angry |
| `Worried` | Worried |
| `Attack` | Attack |
| `HitReact` | React to being hit |
| `Sleeping` | Sleep |
| `Eat` | Eat |

## Related
- [sidekick_component](../sidekick_component/README.md)
