# interactable_duration.SetRemainingInteractDurationForAgent

> Summary: Sets an agent’s remaining duration, in seconds, for interaction. Fails if the agent is not interacting with this component.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Sets an agent’s remaining duration, in seconds, for interaction. Fails if the agent is not interacting with this component.
SetRemainingInteractDurationForAgent<final><native><public>(Agent:agent, RemainingDuration:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `During a hold, set the remainder to 0.2 seconds and wait 0.6 seconds` → `interactingAfter=0 remain=fail`
- Partially verified (v44.00, in the editor): `Shorten the remainder to 0.2 seconds during a hold and wait 0.6 seconds` → `interacting=0 started=1 succeeded=1 canceled=0`

## Specification
- Because `Start[]` from Verse advances to success without waiting for the hold, a test that shortened the remaining time to 0.2 seconds during the hold and waited 0.6 seconds gave `interacting=0 started=1 succeeded=1`, and no effect of the setting was visible (UEFN editor record).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 長押しの残りを短くする（インタラクト中の agent だけに効く）
Hurry(D:interactable_duration, A:agent)<transacts>:void =
    D.SetRemainingInteractDurationForAgent(A, 0.2)
```
