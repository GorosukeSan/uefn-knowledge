# text_block.GetShadowOpacity

> Summary: Gets the opacity of the shadow.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Gets the opacity of the shadow.
GetShadowOpacity<native><public>():type {_X:float where 0.000000 <= _X, _X <= 1.000000}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default → 0.25 / one created with DefaultShadowOpacity := 0.5` → `default=0.000000 set0.25=0.250000 initField=0.500000`
