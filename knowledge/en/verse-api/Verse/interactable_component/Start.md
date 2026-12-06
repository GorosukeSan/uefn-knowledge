# interactable_component.Start

> Summary: Attempt to start an interaction. Fails if the agent does not pass the CanInteract function.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Attempt to start an interaction. Fails if the agent does not pass the CanInteract function.
Start<final><public>(Agent:agent)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Start[] with a player → number of InteractingAgents` → `start=ok interacting=0`
- Partially verified (v44.00, in the editor): `Start[] on a component without a hold → InteractingAgents and event counts after 0.1 seconds` → `start=ok interacting=0 started=1 succeeded=1 canceled=0`
- Partially verified (v44.00, in the editor): `Start[] on a component with a 2-second hold → after 0.1 seconds and after 2.3 seconds` → `start=ok interacting=0 started=1 succeeded=1 canceled=0 | after2.3s interacting=0 started=1 succeeded=1 canceled=0`
