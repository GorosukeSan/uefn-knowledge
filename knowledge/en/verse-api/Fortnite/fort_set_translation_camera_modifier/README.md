# fort_set_translation_camera_modifier

> Summary: Camera modifier that sets the camera's translation, replacing whatever the camera state arrived with rather than offsetting it. The translation is always in global-space.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/SceneGraphCameras`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that sets the camera's translation, replacing whatever the camera state arrived with rather than offsetting it. The translation is always in global-space.
fort_set_translation_camera_modifier<native><public> := class<concrete>(camera_modifier):
    @editable
    # The global-space translation to set on the camera.
    var Translation<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Translation` `@editable` | `var Translation<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}` | The global-space translation to set on the camera. |

## Behavior summary
- When `Evaluate` is called from Verse, the input camera_state is returned unchanged (verified (v44.00, in the editor): no fort_* modifier had any effect in 2 ways, calling it directly and calling it stacked on the generic `modifier_stack(camera_state)`). Native modifiers are thought to work only inside the camera system (when the director evaluates them) (Unverified: not checked on screen by stacking them on a camera).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default Translation and Evaluate of fort_set_translation_camera_modifier{} (input (1,2,3))` → `defaultTranslation=(0.000000,0.000000,0.000000) evaluated=(1.000000,2.000000,3.000000)`
- Partially verified (v44.00, in the editor): `Evaluate with Translation (10,20,30) (input (1,2,3), yaw 45)` → `loc=(1.000000,2.000000,3.000000) rot=(yaw=45.000000,pitch=0.000000,roll=0.000000)`
- Partially verified (v44.00, in the editor): `Change Translation with set and read back, stack on a generic stack and Evaluate` → `afterSet=(0.000000,700.000000,0.000000) viaStack=(0.000000,0.000000,0.000000)`
- Partially verified (v44.00, in the editor): `Stack set_translation (Up 300, Forward -200 from the base) on a camera at the base position and show it. Further stack offset (Global Left 50) after it` → `setOnly=(0,300,-200)y90p0 setThenOffset=(50,300,-200)y90p0`
- Partially verified (v44.00, in the editor): on a camera shown on screen, only the position takes the specified value and the orientation does not change. An offset stacked after it is added to that position.
- Partially verified (v44.00, in the editor): stacking it on CameraModifiers of a camera not shown on screen and calling Evaluate never returned, and the session disconnected (twice; the same when run alone). Just stacking it on a camera shown on screen works normally. Do not call Evaluate from Verse.
