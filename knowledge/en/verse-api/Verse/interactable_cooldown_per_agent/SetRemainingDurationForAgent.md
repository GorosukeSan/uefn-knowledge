# interactable_cooldown_per_agent.SetRemainingDurationForAgent

> Summary: Set the remaining per agent cooldown duration in seconds, for the agent supplied.When a cooldown starts on the component for an agent, if there is an in progress interaction for that agent, it is canceled.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Set the remaining per agent cooldown duration in seconds, for the agent supplied.When a cooldown starts on the component for an agent, if there is an in progress interaction for that agent, it is canceled.
SetRemainingDurationForAgent<final><native><public>(Agent:agent, InRemainingDuration:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class
- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Set(3.5) → Get on an interactable_cooldown_per_agent not attached to a component` → `get=0.000000`
- Partially verified (v44.00, in the editor): `Set the per-agent cooldown attached to the component to 2.0 → CanInteract → set back to 0` → `get=2.000000 canWhileCooling=fail afterZero=ok`

## Specification
- It can be set even for an agent who has not interacted, decreases over time, and writing 0 cancels it immediately (check record, v43.00, in the editor: `0 → set 5 → 4 after 1 s → set 0 → 0`).
- Setting the personal cooldown attached to the component to 2.0 makes `Get` return 2.0 too, and `CanInteract[]` fails. Setting it back to 0 returns to success (UEFN editor record).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 特定の agent のクールダウンを解除する
Reset(Cd:interactable_cooldown_per_agent, A:agent)<transacts>:void =
    Cd.SetRemainingDurationForAgent(A, 0.0)
```
