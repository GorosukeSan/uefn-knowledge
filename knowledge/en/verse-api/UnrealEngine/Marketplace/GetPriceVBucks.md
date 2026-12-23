# Marketplace.GetPriceVBucks

> Summary: Marketplace.GetPriceVBucks
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Marketplace`

## Declaration
```verse
GetPriceVBucks<native><public>(P:price_vbucks):float
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetPriceVBucks of MakePriceVBucks(0) / (1000000)` → `0=0.000000 1000000=1000000.000000`

## Example
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

Show(Price:price_vbucks):void =
    Print("price: {GetPriceVBucks(Price)} V-Bucks")
```
