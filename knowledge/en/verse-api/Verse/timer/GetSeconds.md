# timer.GetSeconds

> Summary: timer.GetSeconds
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
GetSeconds<override><final>()<reads>:float = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Overriding base functions
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Play with PlayRate 2 and StartSeconds 10 → right after and after 0.3 seconds` → `rate2 start10: atPlay=10.000000 after0.3s=10.600000`
- Partially verified (v44.00, in the editor): `0.3 seconds with PlayRate -1 and StartSeconds 1` → `rateMinus1 start1 after0.3s=0.699000`
