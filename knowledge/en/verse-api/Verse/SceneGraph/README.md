# SceneGraph (module-level functions and values)

> Summary: SceneGraph (module-level functions and values)
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Functions
| Function | Description (digest) |
| --- | --- |
| [MakeEntityHandle](MakeEntityHandle.md) | Returns a handle that refers to the `Target` entity. |
| [CloneCameraBody](CloneCameraBody.md) | Constructor that clones an existing camera_body. Useful for writing camera modifiers as it makes it easier to create a c |
| [CloneCameraLens](CloneCameraLens.md) | Constructor that clones an existing camera_lens. Useful for writing camera modifiers as it makes it easier to create a c |
| [CloneCameraState](CloneCameraState.md) | Constructor that clones an existing camera_state. Useful for writing camera modifiers as it makes it easier to create a |

## Specification
- In the UEFN v43.00 editor, delegation of `CloneCameraLens` gives a copy that differs only in the fields written before the delegation.
