# fort_ability_point

> Summary: Runs custom Verse logic at one moment of the ability timeline, on the server. Subclass it and override AbilityPoint, then add the subclass to an ability. Do not add fort_ability_point itself: it does nothing on its own.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
# Runs custom Verse logic at one moment of the ability timeline, on the server. Subclass it and override AbilityPoint, then add the subclass to an ability. Do not add fort_ability_point itself: it does nothing on its own.
fort_ability_point<native><public> := class(fort_ability_timeline_element_point):
    # Called once when the timeline reaches Time. Canceled when the ability ends if it is still running; work started with `spawn` keeps running.
    AbilityPoint<native_callable><public>(AbilityEffect:ability_effect_component)<suspends>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)

## Functions
| Function | Description (digest) |
| --- | --- |
| [AbilityPoint](AbilityPoint.md) | Called once when the timeline reaches Time. Canceled when the ability ends if it is still running; work started with `sp |

## Behavior in the editor
(Unverified)
