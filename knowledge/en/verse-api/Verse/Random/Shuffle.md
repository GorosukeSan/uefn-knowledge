# Random.Shuffle

> Summary: Makes an `array` with the same elements as `Input` shuffled in a random order.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Random`

## Declaration
```verse
# Makes an `array` with the same elements as `Input` shuffled in a random order.
Shuffle<public>(Input:[]t where t:type)<transacts>:[]t = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `Shuffle array{1..5} (do the length and sum stay the same?)` → `len=5 sum=15 original=5`

## Example
```verse
using { /Verse.org/Random }
Mix(Items:[]string)<transacts>:[]string = Shuffle(Items)
```
