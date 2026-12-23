# fort_ability_span

> Summary: Runs custom Verse logic over a window of the ability timeline, on the server. Subclass it and override AbilitySpanStarted and AbilitySpanStopped, then add the subclass to an ability. Do not add fort_ability_span itself: it does nothing on its own.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Abilities`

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
| Function | Description (digest) |
| --- | --- |
| [AbilitySpanStarted](AbilitySpanStarted.md) | Called when the timeline reaches BeginTime. Canceled when the span stops if it is still running; work started with `spaw |
| [AbilitySpanStopped](AbilitySpanStopped.md) | Called when the timeline reaches EndTime, or when the ability ends first (including for an EndTime of Inf). Canceled whe |

## Behavior in the editor
- `AbilitySpanStarted` is called in the frame after `Use`, and `AbilitySpanStopped` is called on timeout or inside `Cancel`. When stopping, the ongoing `AbilitySpanStarted` is canceled first (verified (v44.10, in the editor)). → AbilityParticles
