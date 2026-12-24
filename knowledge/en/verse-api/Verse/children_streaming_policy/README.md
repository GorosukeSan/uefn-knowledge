# children_streaming_policy

> Summary: An enum for whether child entities load together with their parent or separately.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## How to use it
With `Atomic`, the children are there whenever the parent is, which suits a door and its handle. With `Discrete`, children load on their own, so the parent can be visible before they are.

No function or field takes this value, so it cannot be set from Verse (v44.10).

## Declaration
```verse
# Child entities client streaming modes
children_streaming_policy<native><public> := enum:
    # Child entities are loaded atomically with their parent.
    Atomic
    # Child entities are loaded independently from their parent.
    Discrete
```

## Values
| Value | Meaning |
| --- | --- |
| `Atomic` | Loaded together with the parent |
| `Discrete` | Loaded separately from the parent |

## Related
- [entity_streaming_policy](../entity_streaming_policy/README.md)
