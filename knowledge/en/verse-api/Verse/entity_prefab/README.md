# entity_prefab

> Summary: Reference type to editor defined prefab. Only generated digest code should reference this type.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@predicts_compatible
# Reference type to editor defined prefab. Only generated digest code should reference this type.
entity_prefab<native><public> := class<computes><epic_internal>:
```

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.

## Example
```verse
using { /Verse.org/SceneGraph }

Has(P:?entity_prefab):logic =
    if (P?) then true else false
```
