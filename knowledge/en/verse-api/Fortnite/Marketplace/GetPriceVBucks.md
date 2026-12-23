# Marketplace.GetPriceVBucks

> Summary: DEPRECATED - Use `GetPriceVBucks` from the /UnrealEngine.com/Marketplace module instead.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Marketplace`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
@deprecated {Message := "Use `GetPriceVBucks` from the /UnrealEngine.com/Marketplace module instead."}
# DEPRECATED - Use `GetPriceVBucks` from the /UnrealEngine.com/Marketplace module instead.
(/Fortnite.com/Marketplace:)GetPriceVBucks<public>(P:(/Fortnite.com/Marketplace:)price_vbucks):float = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)
- `@deprecated {Message := "Use `GetPriceVBucks` from the /UnrealEngine.com/Marketplace module instead."}`: deprecated

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Read (/UnrealEngine.com/Marketplace:)MakePriceVBucks(100) / (-5) with GetPriceVBucks of both Fortnite and UnrealEngine` → `100: fn=100.000000 ue=100.000000 | -5: fn=-5.000000 ue=-5.000000`

## Notes
- Deprecated: use the one with the same name in the `/UnrealEngine.com/Marketplace` module.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Marketplace }
using { /UnrealEngine.com/Temporary/Diagnostics }

getpricevbucks_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Price := MakePriceVBucks(500.0)
        Print("価格 {GetPriceVBucks(Price)} V-Bucks")
```
