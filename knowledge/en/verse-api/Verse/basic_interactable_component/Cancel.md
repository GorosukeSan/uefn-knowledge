# basic_interactable_component.Cancel

> Summary: Attempt to cancel an interaction. Fails if the supplied agent is not currently interacting with the component.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Attempt to cancel an interaction. Fails if the supplied agent is not currently interacting with the component.
Cancel<native><public>(Agent:agent)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Cancel[] before Start / after Start` → `beforeStart=fail afterStart=fail`
- Partially verified (v44.00, in the editor): `With a 5-second hold, Cancel[] before Start and during the hold` → `beforeStart=fail duringHold=fail interacting=0 started=1 succeeded=1 canceled=0`

## Specification
- `Start[]` from Verse advances to success immediately and does not stay in `InteractingAgents`, so in the editor (v44.00), `Cancel[]` failed before Start, after it and while hold time was set (UEFN editor record). Behavior while a player is actually holding is not verified.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# インタラクト中の agent を全員取り消す
CancelAll(C:basic_interactable_component)<transacts>:void =
    for (A : C.InteractingAgents):
        if (C.Cancel[A]) {}
```
