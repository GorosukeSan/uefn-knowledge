# Colors.MakeColorFromTemperature

> Summary: Makes an ACES 2065-1 `color` from the chromaticity of a blackbody radiator at `Temperature` Kelvin. `Temperature` is clamped such that `0 <= Temperature`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Colors`

## Declaration
```verse
# Makes an ACES 2065-1 `color` from the chromaticity of a blackbody radiator at `Temperature` Kelvin.
# `Temperature` is clamped such that `0 <= Temperature`.
MakeColorFromTemperature<native><public>(Temperature:float)<converges>:color
```

## Properties (from the declaration)
- `<converges>`: A pure computation that always terminates

## Behavior in the editor
- Partially verified (v44.00, in the editor): `MakeColorFromTemperature(6500) / (2000)` → `6500K=(1.019333,0.993759,1.030134) 2000K=(1.359081,0.754264,0.134091)`

## Notes
- Below 1000 K and above 15000 K it stops at a narrower range than the digest description (`0 <=`). There is no record of trying below 1000 K or above 15000 K in the UEFN editor (only 2000 K and 6500 K).

## Example
```verse
using { /Verse.org/Colors }

Candle()<computes>:color = MakeColorFromTemperature(1900.0)
Daylight()<computes>:color = MakeColorFromTemperature(6500.0)
```
