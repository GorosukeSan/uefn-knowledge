# children_streaming_policy

> Summary: Child entities client streaming modes
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Child entities client streaming modes
children_streaming_policy<native><public> := enum:
    # Child entities are loaded atomically with their parent.
    Atomic
    # Child entities are loaded independently from their parent.
    Discrete
```

## Example
```verse
using { /Verse.org/SceneGraph }

IsTogether(P:children_streaming_policy):logic =
    case (P):
        children_streaming_policy.Atomic => true
        children_streaming_policy.Discrete => false
```
