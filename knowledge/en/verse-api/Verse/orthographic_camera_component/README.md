# orthographic_camera_component

> Summary: A camera without perspective. Near and far objects appear the same size.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
It suits top-down puzzles and side scrollers, where size changing with distance gets in the way. For an ordinary view, use [perspective_camera_component](../perspective_camera_component/README.md).

## How to use it
Moving the camera closer does not change how much it shows. Set `OrthographicProjectionWidth` to the length in centimeters that should fit the width of the screen. For a board of 200 cm squares, 12 squares wide, that is `2400.0` plus a margin.

```verse
# Fit the board. Camera is the orthographic_camera_component on the entity
set Camera.OrthographicProjectionWidth = SquareSize * ColumnCount * 1.1
```

To show it, pass it to a [camera_director_component](../camera_director_component/README.md) like any other camera.

## Behavior and notes
- The initial value is `1000.0` (10 m) in v44.00. That is narrow for showing a character in an open area, so set it when you place the camera.
- `0.0` and negative values are accepted as they are (v44.00). Check that a computed value is above 0.
- The direction a character faces still follows the standard Fortnite camera. Section 8 of [Scene Graph cameras](../../../uefn/03_UI_Presentation/SceneGraphCamera.md) covers controls that feel off in top-down and side-scrolling views.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Simple orthographic camera.
orthographic_camera_component<native><public> := class<final_super>(camera_component):
    @editable
    # Determines how wide the camera projects in orthographic mode, in centimeters
    var OrthographicProjectionWidth<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `OrthographicProjectionWidth` `@editable` | `float` | The length that fits the width of the screen (cm). |

## Related
- [camera_component](../camera_component/README.md)
- [learn: orthographic camera](https://learn.gorosuke.net/en/component-docs/camera/orthographic-camera-component/)
