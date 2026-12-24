# Marketplace.MakePriceVBucks

> Summary: Marketplace.MakePriceVBucks
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Marketplace`

## Declaration
```verse
MakePriceVBucks<native><public>(Amount:float)<converges>:price_vbucks
```

## Properties (from the declaration)
- `<converges>`: A pure computation that always terminates

## Behavior in the editor
- v44.00: `Read back MakePriceVBucks(500) / (-1) / (1.5)` → `500.000000 neg=-1.000000 frac=1.500000`

## Example
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

Price():price_vbucks =
    MakePriceVBucks(500.0)
```

## Related
- [price_vbucks](../price_vbucks/README.md)
