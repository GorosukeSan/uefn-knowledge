# basic_interactable_component.Succeed

> Summary: Attempt to succeed at an interaction. Success will also happen automatically after InteractDuration has elapsed after starting an interaction. Fails if the supplied agent is not currently interacting with the component.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Attempt to succeed at an interaction. Success will also happen automatically after InteractDuration has elapsed after starting an interaction. Fails if the supplied agent is not currently interacting with the component.
Succeed<native><public>(Agent:agent)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Succeed[] before Start / after Start` → `beforeStart=fail afterStart=fail interacting=0`
- Partially verified (v44.00, in the editor): `Succeed[] before Start and during the hold, with a 5-second hold` → `beforeStart=fail duringHold=fail interacting=0 started=1 succeeded=1 canceled=0`
