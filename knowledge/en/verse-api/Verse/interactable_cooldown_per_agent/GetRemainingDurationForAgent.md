# interactable_cooldown_per_agent.GetRemainingDurationForAgent

> Summary: Get the remaining per agent cooldown duration in seconds, for the agent supplied. Returns zero when that agent has no cooldown running.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Get the remaining per agent cooldown duration in seconds, for the agent supplied. Returns zero when that agent has no cooldown running.
GetRemainingDurationForAgent<final><native><public>(Agent:agent)<transacts>:float
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class
- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Before and after Start→Succeed with a 4-second per-agent cooldown, and after 1 second` → `before=0.000000 afterSucceed=0.000000 after1s=0.000000`
- Partially verified (v44.00, in the editor): `With a 4-second personal cooldown, before and after Start (immediate success) and after 1 second` → `before=0.000000 afterSuccess=3.899819 after1s=2.897995 started=1 succeeded=1 canceled=0`

## Specification
- With a 4 second personal cooldown, right after `Start[]` succeeds it is about 3.9 seconds, and 1 second later about 2.9 seconds (UEFN editor record). It is 0 before Start.
- Check record (v43.00, in the editor): 1 second after setting 5 with `SetRemainingDurationForAgent` it is 4, and setting 0 gives 0.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Remaining(C:basic_interactable_component, A:agent)<transacts>:float =
    if (Cd := C.CooldownPerAgent?) then Cd.GetRemainingDurationForAgent(A) else 0.0
```
