# interactable_component.Start

> Summary: Attempt to start an interaction. Fails if the agent does not pass the CanInteract function.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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

## Specification
- Digest description: starts an interaction. It fails if the agent does not pass `CanInteract`. If it passes, `OnStarted` is called. If `OnStarted` fails, `Start` fails too and changes are rolled back (UEFN editor record).
- In the editor on v43 and later, even on a `basic_interactable_component` with a hold (`InteractableDuration`) set, `Start[]` from Verse advances to success immediately without waiting for the hold. `InteractingAgents` stays 0.
- The flow when a player actually presses the interact key (hold, entering `InteractingAgents`) is a different path from `Start` in Verse, and the behavior may differ from the editor records on this page (called from Verse) (Unverified).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 開始できた agent の数
CountStarted(C:interactable_component, As:[]agent)<transacts>:int =
    var N:int = 0
    for (A : As, C.Start[A]):
        set N += 1
    N
```
