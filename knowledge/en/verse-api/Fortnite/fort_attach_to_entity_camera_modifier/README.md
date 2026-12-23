# fort_attach_to_entity_camera_modifier

> Summary: Camera modifier that attaches the camera to a target entity.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/SceneGraphCameras`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that attaches the camera to a target entity.
fort_attach_to_entity_camera_modifier<native><public> := class<concrete>(camera_modifier):
    @editable
    # Entity to attach to.
    var TargetEntity<native><public>:entity = external {}

    @editable
    # Modify the render location to attach to the target's location?
    var ShouldFollowTranslation<native><public>:logic = external {}

    @editable
    # Modify the render rotation to attach to the target's rotation?
    var ShouldFollowOrientation<native><public>:logic = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `TargetEntity` `@editable` | `var TargetEntity<native><public>:entity = external {}` | Entity to attach to. |
| `ShouldFollowTranslation` `@editable` | `var ShouldFollowTranslation<native><public>:logic = external {}` | Modify the render location to attach to the target's location? |
| `ShouldFollowOrientation` `@editable` | `var ShouldFollowOrientation<native><public>:logic = external {}` | Modify the render rotation to attach to the target's rotation? |

## Behavior summary
- When `Evaluate` is called from Verse, the input camera_state is returned unchanged (verified (v44.00, in the editor): no fort_* modifier had any effect in 2 ways, calling it directly and calling it stacked on the generic `modifier_stack(camera_state)`). Native modifiers are thought to work only inside the camera system (when the director evaluates them) (Unverified: not checked on screen by stacking them on a camera).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Evaluate with both follows on TargetEntity (position BasePos+Left50, yaw60) (input (1,2,3) yaw0)` → `followBoth loc=(1.000000,2.000000,3.000000) rot=(yaw=0.000000,pitch=0.000000,roll=0.000000) target=(50.000000,2000.000000,0.000000)`
- Partially verified (v44.00, in the editor): `Evaluate with only one follow (Translation only / Orientation only)` → `translationOnly loc=(1.000000,2.000000,3.000000) rot=(yaw=0.000000,pitch=0.000000,roll=0.000000) | orientationOnly loc=(1.000000,2.000000,3.000000) rot=(yaw=0.000000,pitch=0.000000,roll=0.000000)`
- Partially verified (v44.00, in the editor): `Move the target while following, and set TargetEntity to another entity and Evaluate` → `first=(1.000000,2.000000,3.000000) afterTargetMoved=(1.000000,2.000000,3.000000) afterSwitchTarget=(1.000000,2.000000,3.000000)`
- Partially verified (v44.00, in the editor): `Evaluate with an entity not put in the scene as TargetEntity` → `targetNotInScene loc=(1.000000,2.000000,3.000000) rot=(yaw=0.000000,pitch=0.000000,roll=0.000000)`
- Partially verified (v44.00, in the editor): `The view when the attach target is jumped to Left 500, yaw 90 (12 times every 0.1 seconds, no other modifiers)` → `start=(0,0,0)y0p0 move: (0,0,0)y0p0 (500,0,0)y90p0 (500,0,0)y90p0 (500,0,0)y90p0 (500,0,0)y90p0 (500,0,0)y90p0 (500,0,0)y90p0 (500,0,0)y90p0 (500,0,0)y90p0 (500,0,0)y90p0 (500,0,0)y90p0 (500,0,0)y90p0 | settled=(500,0,0)y90p0`
- Partially verified (v44.00, in the editor): `attach a yaw 0 camera to an entity at Left 200, yaw 60 (both / position only / orientation only)` → `both=(200,0,0)y60p0 translationOnly=(200,0,0)y0p0 orientationOnly=(0,0,0)y60p0`
- Partially verified (v44.00, in the editor): ShouldFollowTranslation / ShouldFollowOrientation work independently. Overview → SceneGraphCameras
