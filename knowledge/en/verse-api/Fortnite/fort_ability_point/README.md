# fort_ability_point

> Summary: A part that runs your own Verse once at a set time in an ability. Make a subclass and write the work in `AbilityPoint`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Use it for things the ready-made parts do not cover, such as adding score 0.3 seconds after a windup or opening nearby doors. For work that lasts, choose [fort_ability_span](../fort_ability_span/README.md).

## How to use it
(type-checked, v44.10)
```verse
using { /Fortnite.com/Abilities }
using { /UnrealEngine.com/Abilities }
using { /Verse.org/Simulation }

announce_point := class<concrete>(fort_ability_point):

    @editable
    Text:string = "Boom!"

    AbilityPoint<override>(AbilityEffect:ability_effect_component)<suspends>:void =
        Print(Text)

    Cancel<override>()<transacts>:void = {}
```

It does not compile unless you also write `Cancel`. Leave it empty, as here, if there is nothing to do.

Put the class into a [fort_template_ability](../fort_template_ability/README.md), as in `set Ability.AbilityElements = array{announce_point{Time := 0.3}}`. Adding `fort_ability_point` itself does nothing.

## Behavior and notes
With `Time := 0.3` it was called once at 0.30 seconds (v44.00). It runs on the server.

If the ability ends while `AbilityPoint` is waiting, the wait is canceled too. Use `spawn` for work that should outlive the ability.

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
| Function | Description |
| --- | --- |
| `AbilityPoint` | Called when `Time` is reached. The argument is the component of the running effect. |
