# basic_interactable_component.Cancel

> Summary: Attempt to cancel an interaction. Fails if the supplied agent is not currently interacting with the component.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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
