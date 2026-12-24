# fort_ability_attribute_modifier

> Summary: How an attribute is changed: add, multiply or replace.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Set it in `Modifier` of [fort_attribute_modifier](../fort_attribute_modifier/README.md) to decide what `Value` means. Use `Add` with `50.0` to raise maximum health by 50, `Multiply` with `1.5` to run 1.5 times faster, or `Override` to force one fixed value.

`Multiply` is easy to work with for speed and gravity, because you need not know the original value.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_attribute_modifier<native><public> := enum<open>:
    Add
    Multiply
    Override
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)
