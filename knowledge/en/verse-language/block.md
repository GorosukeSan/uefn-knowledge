# block

> Summary: `block` groups expressions into one. Its value is that of the last expression, and names defined inside are not visible outside.
> Applies to: UEFN v44.10

## Syntax
```verse
block:
    A := 2
    A * 10
block { A := 1; A + 1 }
{ 1; 2 }          # braces without `block`
(1; 2)            # parentheses with ;
```

## Rules
- The value is that of the last expression. `;` and newlines mean "then the next one"; `,` builds a tuple. `block { 1, 2 }` is the tuple `(1, 2)`, so returning it as `:int` is V3510.
- An empty `block {}` is fine in a void function but returning it as `:int` is V3510.
- Names defined with `:=` inside cannot be used outside (V3506).
- Redefining an outer name inside is V3532 (no shadowing), even when the outer definition comes after the block. Sibling blocks can reuse a name.
- An outer `var` can be `set` inside and the change remains.
- The result is a value: `set (block { A }) = 9` does not change `A`. `set` the variable directly.
- A block does not create a failure context, so a bare `Values[0]` in an ordinary function's block is V3512. A `set` in a block inside an `if` condition is rolled back if the condition fails.
- [defer](defer.md) expressions inside run on leaving the block. `return` leaves the whole function (code after the block is then unreachable, warning V2000).
- Bodies of `if` / `for` / `loop` / `case` are written like blocks, indented or in braces. Continuing on the same line after `:`, as in `block: 1`, is V3514.

## Observed behaviour
- v44.10: the value is the last expression and inner names do not leak.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

block_demo_device := class(creative_device):
    Area(Width:int, Height:int):int =
        Inner := block:
            # A and B are not visible outside the block
            A := Width - 2
            B := Height - 2
            A * B
        Inner + 1

    OnBegin<override>()<suspends>:void =
        Print("area={Area(5, 6)}")
```

## Common mistakes
- Thinking `block { 1, 2 }` is two statements.
- Defining a name that already exists outside (V3532).

## Related
[if](if.md) / [for](for.md) / [loop](loop.md) / [case](case.md) / [defer](defer.md) / [return](return.md)
