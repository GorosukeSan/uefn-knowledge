# Marketplace.GetEntitlementsChangedEvent

> Summary: Used to listen for entitlement change events during a game session. Runtime error if `entitlement` is used directly.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Marketplace`

## Declaration
```verse
# Used to listen for entitlement change events during a game session.
# Runtime error if `entitlement` is used directly.
GetEntitlementsChangedEvent<native><public>(Player:player, entitlement_type:subtype(entitlement)):listenable(tuple(player, []entitlement_change(entitlement_type)))
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Subscribe to GetEntitlementsChangedEvent(P, entitlement) and wait 0.2 seconds` → `subscribed ok, eventsWithoutChange=0`

## Example
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

Watch(Player:player, Kind:subtype(entitlement)):cancelable =
    GetEntitlementsChangedEvent(Player, Kind).Subscribe(OnChanged)

OnChanged(Change:tuple(player, []entitlement_change(entitlement))):void =
    Print("entitlements changed: {Change(1).Length}")
```
