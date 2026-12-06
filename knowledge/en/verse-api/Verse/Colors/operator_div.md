# Colors.operator'/'

> Summary: Makes an ACES 2065-1 `color` from each component of `c` divided by `factor`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Colors`

## Declaration
```verse
# Makes an ACES 2065-1 `color` from each component of `c` divided by `factor`.
(/Verse.org/Colors:)operator'/'<native><public>(c:color, factor:float)<decides><converges>:color

# Makes an ACES 2065-1 `color` from each component of `c` divided by `factor`.
(/Verse.org/Colors:)operator'/'<native><public>(c:color, factor:int)<decides><converges>:color
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<converges>`: A pure computation that always terminates

## Behavior in the editor
- Partially verified (v44.00, in the editor): `White / 2.0, / 0.0, / 0` → `half=(0.500009) zero=fail intZero=fail`
