# interactable_component.SignalSucceedEvent

> Summary: Fires the SucceededEvent event.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Fires the SucceededEvent event.
SignalSucceedEvent<native><protected>(Agent:agent)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<protected>`: can be called only from inside a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SignalStartEvent → SignalSucceedEvent inside OnStarted` → `start=ok calls=1 started=1 succeeded=1 canceled=0`
