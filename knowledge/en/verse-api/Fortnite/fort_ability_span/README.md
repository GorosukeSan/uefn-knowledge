# fort_ability_span

> Summary: A part that runs your own Verse at the start and end of a stretch of an ability. Write two functions in a subclass.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Use it for things you start and must clean up, such as raising a shield or opening and closing a door. For a single action, [fort_ability_point](../fort_ability_point/README.md) is shorter.

## How to use it
This part turns on a light and turns it off when the ability ends.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Abilities }
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Abilities }
using { /Verse.org/Simulation }

light_span := class(fort_ability_span):

    Light:customizable_light_device

    AbilitySpanStarted<override>(AbilityEffect:ability_effect_component)<suspends>:void =
        Light.TurnOn()

    AbilitySpanStopped<override>(AbilityEffect:ability_effect_component)<suspends>:void =
        Light.TurnOff()

    Cancel<override>()<transacts>:void = {}
```

It does not compile unless you also write `Cancel`. Put it into `AbilityElements` of a [fort_template_ability](../fort_template_ability/README.md) with a `BeginTime` and an `EndTime`. Adding `fort_ability_span` itself does nothing.

## Behavior and notes
For a part from 0.2 to 0.6 seconds, `AbilitySpanStarted` was called at 0.20 seconds and `AbilitySpanStopped` at 0.60. With a `BeginTime` of 0, it is called on the frame after `Use` (v44.10). If `AbilitySpanStarted` is still waiting when the end comes, it is canceled first (v44.00).

`AbilitySpanStopped` is also called, inside the `Cancel` call, when the ability is canceled partway; this was checked by canceling a five-second part after 0.5 seconds (v44.00). Put cleanup there and it always runs.

A long wait inside `AbilitySpanStopped` is canceled once the ability ends. Clean up without waiting, or use `spawn`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
# Runs custom Verse logic over a window of the ability timeline, on the server. Subclass it and override AbilitySpanStarted and AbilitySpanStopped, then add the subclass to an ability. Do not add fort_ability_span itself: it does nothing on its own.
fort_ability_span<native><public> := class(fort_ability_timeline_element_span):
    # Called when the timeline reaches BeginTime. Canceled when the span stops if it is still running; work started with `spawn` keeps running.
    AbilitySpanStarted<native_callable><public>(AbilityEffect:ability_effect_component)<suspends>:void = external {}

    # Called when the timeline reaches EndTime, or when the ability ends first (including for an EndTime of Inf). Canceled when the ability ends if it is still running; work started with `spawn` keeps running.
    AbilitySpanStopped<native_callable><public>(AbilityEffect:ability_effect_component)<suspends>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)

## Functions
| Function | Description |
| --- | --- |
| `AbilitySpanStarted` | Called when `BeginTime` is reached. |
| `AbilitySpanStopped` | Called when `EndTime` is reached, or when the ability ends first. |
