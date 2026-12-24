# SceneGraph (module-level functions and values)

> Summary: The module of Scene Graph types and functions, built around `entity` and `component`. The types have their own pages; this one covers the four functions directly in the module.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Copying camera settings with a few changes
Camera settings cannot be changed after they are made, so you create a new one: write the items to change and copy the rest. `CloneCameraState`, `CloneCameraBody` and `CloneCameraLens` do the copying.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }

# A telephoto lens: only the focal length changes, to 85 mm
MakeTelephoto<constructor>(Source:camera_lens)<computes> := camera_lens:
    FocalLengthMillimeters := 85.0
    CloneCameraLens<constructor>(Source)
```

What you write first wins, and anything you leave out keeps the original value (v43.00). You need this when writing your own [camera_modifier](../camera_modifier/README.md).

## Making a handle from an entity
`MakeEntityHandle` turns an `entity` into an [entity_handle](../entity_handle/README.md), for passing an `entity` you have to a function that takes a handle. It is `@experimental`, so you cannot use it in a published island.

## Functions
| Function | Description |
| --- | --- |
| `CloneCameraState` | Copies a camera state |
| `CloneCameraBody` | Copies the camera body settings |
| `CloneCameraLens` | Copies the lens settings. Odd values are copied as they are (v44.00) |
| `MakeEntityHandle` | Makes a handle that refers to an `entity` |

## Related
- [entity](../entity/README.md)
- [component](../component/README.md)
- [camera_state](../camera_state/README.md)
