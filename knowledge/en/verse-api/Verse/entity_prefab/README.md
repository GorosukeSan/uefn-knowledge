# entity_prefab

> Summary: The type that refers to a prefab made in the editor. It is for generated code; you do not write it in your own.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## How to use it
To spawn a prefab from Verse, use the class with the same name. If you make a prefab called `crate` in the editor, a class named `crate` appears in your project's `Assets.digest.verse`. Create it with `crate{}` and place it with `AddEntities`.

From there it works like any other [entity](../entity/README.md).

## Declaration
```verse
@predicts_compatible
# Reference type to editor defined prefab. Only generated digest code should reference this type.
entity_prefab<native><public> := class<computes><epic_internal>:
```

## Related
- [entity.AddEntities](../entity/AddEntities.md)
