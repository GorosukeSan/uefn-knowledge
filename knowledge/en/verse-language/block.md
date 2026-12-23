# block

> Summary: `block` groups expressions into one. Its value is that of the last expression, and names defined inside are not visible outside.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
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
- Redefining an outer name inside is V3532 (no shadowing). Sibling blocks can reuse a name.
- An outer `var` can be `set` inside and the change remains.
- A block does not create a failure context. A `set` in a block inside an `if` condition is rolled back if the condition fails.
- [defer](defer.md) expressions inside run on leaving the block. `return` leaves the whole function (code after the block is then unreachable, warning V2000).
- Bodies of `if` / `for` / `loop` / `case` follow the same layout rules as blocks (indented, braces, one line).

## Observed behaviour
- `Verified` (v44.10): the value is the last expression and inner names do not leak.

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
