# guard_spawner_device.DismissAgentHiredGuards

> Summary: Dismisses all hired guards that were recruited by `Instigator`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Dismisses all hired guards that were recruited by `Instigator`.
DismissAgentHiredGuards<public>(Instigator:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Spawn → Hire(P) → subscribe to DismissedEvent and DismissAgentHiredGuards(P)` → `dismissedEvents=1 agents=1`

## Notes
- The GetAgents count stayed at 1 even after the agent was dismissed.
