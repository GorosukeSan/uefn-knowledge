# Verse.MakeClassifiableSubset

> Summary: Constructs a `classifiable_subset` containing the `InElements`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
@experimental
# Constructs a `classifiable_subset` containing the `InElements`.
MakeClassifiableSubset<native><public>(InElements:[]t where t:type)<converges>:classifiable_subset(t)
```

## Properties (from the declaration)
- `<converges>`: A pure computation that always terminates
- `@experimental`: experimental feature. Cannot be used on published islands

## Behavior in the editor
- v44.00: `Build from two instances of a, and Contains[a] / [b] / [base]` → `a=ok b=fail base=ok`

## Example
```verse
base := class<castable>{}
a := class<castable>(base){}
HasA(Items:[]base)<reads><decides>:void =
    Set := MakeClassifiableSubset(Items)
    Set.Contains[a]
```
