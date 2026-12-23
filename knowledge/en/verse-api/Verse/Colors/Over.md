# Colors.Over

> Summary: Blend colors `CA1` and `CA2` with `CA1` over `CA2` using two non-premultiplied `color_alpha` values. Alpha components are clamped between `0.0` and `1.0`. Fails if the value of both clamped Alpha components are `0.0`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Colors`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Blend colors `CA1` and `CA2` with `CA1` over `CA2` using two non-premultiplied `color_alpha` values.
# Alpha components are clamped between `0.0` and `1.0`. Fails if the value of both clamped Alpha components are `0.0`.
Over<public>(CA1:color_alpha, CA2:color_alpha)<decides><reads>:color_alpha = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Over of a semi-transparent red on blue / of transparent over transparent` → `redOverBlue=(0.500000,0.000000,0.500000,1.000000) clear=fail`

## Example
```verse
using { /Verse.org/Colors }

# 背景の上にかさねる。重なりの結果が無ければ前景をそのまま返す
Compose(Front:color_alpha, Back:color_alpha)<reads>:color_alpha =
    if (R := Over[Front, Back]) then R else Front
```
