# Marketplace.GetPriceVBucks

> Summary: Marketplace.GetPriceVBucks
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Marketplace`

## Declaration
```verse
GetPriceVBucks<native><public>(P:price_vbucks):float
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `GetPriceVBucks of MakePriceVBucks(0) / (1000000)` → `0=0.000000 1000000=1000000.000000`
- v44.10: casting the `Price` of `offer`s set to 100 and 1234 with `price_vbucks[Item.Price]` and passing it → `100.000000` and `1234.000000`

## Example
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

Show(Price:price_vbucks):void =
    Print("price: {GetPriceVBucks(Price)} V-Bucks")
```

## Related
- [price_vbucks](../price_vbucks/README.md)
