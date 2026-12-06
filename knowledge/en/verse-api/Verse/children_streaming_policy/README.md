# children_streaming_policy

> Summary: Child entities client streaming modes
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Child entities client streaming modes
children_streaming_policy<native><public> := enum:
```

## Values
```verse
Atomic  # Child entities are loaded atomically with their parent.
Discrete  # Child entities are loaded independently from their parent.
```
