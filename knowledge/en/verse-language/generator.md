# generator

> Summary: `generator(t)` is a sequence that can only be consumed with `for`. Engine search APIs return it.
> Applies to: UEFN v44.10

## Syntax
```verse
F(Source:generator(entity)):void
```

## Rules
- Write `generator(int)` with parentheses; square brackets are V3511.
- Consume it with `for (X : Source)`; the result is an array.
- Filters work as with arrays: `for (X : Source, X > 1)`. [first](for.md#only-the-first-match-first) takes just the first match.
- `for (I -> X : Source)` compiles, but `I` is not an index; it is the same element as `X`.
- `.Length` is V3506, indexing `G[0]` is V3509.
- An array cannot be passed where a `generator` is expected (V3509), nor assigned from one (`Items:[]int = Source`, V3509).
- `generator(player)` can be passed as `generator(agent)`; the reverse is an error (such as V3510).
- It can be a `var`, a class field or an option value. An `@editable` field is V3604, and comparing with `=` is V3509.
- There is no expression to create one (`generator(int){}` is V3506).
- Type aliases such as `ints := generator(int)` are allowed.

To count, index or reuse the items, first collect them into an array with `for`. One function can cover every element type:

```verse
ToArray(Source:generator(t) where t:type):[]t =
    for (Item : Source) { Item }
```

See [the generator API page](../verse-api/Verse/generator/README.md).

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

child_counter_component := class<final_super>(component):
    # Collect into an array to get Length and indexing
    ToEntityArray(Source:generator(entity))<transacts>:[]entity =
        for (Item : Source):
            Item

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Children := ToEntityArray(Entity.FindDescendantEntities(entity))
        Print("count={Children.Length}")
```

## Common mistakes
- Counting with `.Length`.
- Passing an array instead.
- Writing the type with square brackets.

## Related
[for](for.md) / [array](array.md) / [generator API](../verse-api/Verse/generator/README.md)
