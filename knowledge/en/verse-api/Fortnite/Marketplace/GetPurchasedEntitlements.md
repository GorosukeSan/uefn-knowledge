# Marketplace.GetPurchasedEntitlements

> Summary: DEPRECATED - Use `GetPurchasedEntitlements` from the /UnrealEngine.com/Marketplace module instead.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Marketplace`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
@deprecated {Message := "Use `GetPurchasedEntitlements` from the /UnrealEngine.com/Marketplace module instead."}
# DEPRECATED - Use `GetPurchasedEntitlements` from the /UnrealEngine.com/Marketplace module instead.
(/Fortnite.com/Marketplace:)GetPurchasedEntitlements<public>(Player:player, entitlement_type:subtype((/UnrealEngine.com/Marketplace:)entitlement))<suspends>:[]tuple(entitlement_type, int) = external {}
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)
- `@deprecated {Message := "Use `GetPurchasedEntitlements` from the /UnrealEngine.com/Marketplace module instead."}`: deprecated

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetPurchasedEntitlements of Fortnite and UnrealEngine with type entitlement` → `fn=0 ue=0`

## Notes
- Deprecated: use the one with the same name in the `/UnrealEngine.com/Marketplace` module.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Marketplace }
using { /UnrealEngine.com/Temporary/Diagnostics }

coin_entitlement := class<final>(entitlement){}

getpurchasedentitlements_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            spawn{Show(Player)}

    Show(Player:player)<suspends>:void =
        Owned := GetPurchasedEntitlements(Player, entitlement)
        Print("購入済みの権利の種類: {Owned.Length}")
```
