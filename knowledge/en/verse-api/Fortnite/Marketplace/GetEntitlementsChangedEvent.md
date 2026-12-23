# Marketplace.GetEntitlementsChangedEvent

> Summary: DEPRECATED - Use `GetEntitlementsChangedEvent` from the /UnrealEngine.com/Marketplace module instead.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Marketplace`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
@deprecated {Message := "Use `GetEntitlementsChangedEvent` from the /UnrealEngine.com/Marketplace module instead."}
# DEPRECATED - Use `GetEntitlementsChangedEvent` from the /UnrealEngine.com/Marketplace module instead.
(/Fortnite.com/Marketplace:)GetEntitlementsChangedEvent<public>(Player:player, entitlement_type:subtype((/UnrealEngine.com/Marketplace:)entitlement)):listenable(tuple(player, [](/UnrealEngine.com/Marketplace:)entitlement_change(entitlement_type))) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)
- `@deprecated {Message := "Use `GetEntitlementsChangedEvent` from the /UnrealEngine.com/Marketplace module instead."}`: deprecated

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe with a function receiving entitlement_change(entitlement) → 0.5 seconds → Cancel (no granting)` → `subscribed events=0`

## Notes
- Deprecated: use the one with the same name in the `/UnrealEngine.com/Marketplace` module.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Marketplace }
using { /UnrealEngine.com/Temporary/Diagnostics }

getentitlementschangedevent_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers()):
            GetEntitlementsChangedEvent(Player, entitlement).Subscribe(OnChanged)

    OnChanged(Result:tuple(player, []entitlement_change(entitlement))):void =
        Print("権利が変化した: {Result(1).Length} 件")
```
