# debug_draw

> Summary: debug draw class to draw debug shapes on screen.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/Diagnostics`

## Declaration
```verse
# debug draw class to draw debug shapes on screen.
debug_draw<native><public> := class:
    # Channel will be used to clear specific debug draw.
    Channel<native><public>:subtype(debug_draw_channel) = external {}

    # Show Debug Draw for the channel for all users.
    ShowChannel<native><public>()<transacts>:void

    # Hide Debug Draw for the channel for all users.
    HideChannel<native><public>()<transacts>:void

    # Clears all debug draw for the channel.
    ClearChannel<native><public>()<transacts>:void

    # Clears all debug draw from this debug_draw instance.
    Clear<native><public>()<transacts>:void

    # Draws a sphere at the named location, and using the provided draw parameters.
    DrawSphere<native><public>(Center:(/Verse.org/SpatialMath:)vector3, ?Radius:float = external {}, ?Color:color = external {}, ?NumSegments:int = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void

    # Draws a sphere at the named location, and using the provided draw parameters.
    DrawSphere<public>(Center:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, ?Radius:float = external {}, ?Color:color = external {}, ?NumSegments:int = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void = external {}

    # Draws a box at the named location, and using the provided draw parameters
    DrawBox<native><public>(Center:(/Verse.org/SpatialMath:)vector3, Rotation:(/Verse.org/SpatialMath:)rotation, ?Extent:(/Verse.org/SpatialMath:)vector3 = external {}, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void

    # Draws a box at the named location, and using the provided draw parameters
    DrawBox<public>(Center:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, ?Extent:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void = external {}

    # Draws a capsule at the named location, and using the provided draw parameters.
    DrawCapsule<native><public>(Center:(/Verse.org/SpatialMath:)vector3, Rotation:(/Verse.org/SpatialMath:)rotation, ?Height:float = external {}, ?Radius:float = external {}, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void

    # Draws a capsule at the named location, and using the provided draw parameters.
    DrawCapsule<public>(Center:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, ?Height:float = external {}, ?Radius:float = external {}, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void = external {}

    # Draws a cone at the named location, and using the provided draw parameters.
    DrawCone<native><public>(Origin:(/Verse.org/SpatialMath:)vector3, Direction:(/Verse.org/SpatialMath:)vector3, ?Height:float = external {}, ?NumSides:int = external {}, ?AngleWidthRadians:float = external {}, ?AngleHeightRadians:float = external {}, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void

    # Draws a cone at the named location, and using the provided draw parameters.
    DrawCone<public>(Origin:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Direction:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, ?Height:float = external {}, ?NumSides:int = external {}, ?AngleWidthRadians:float = external {}, ?AngleHeightRadians:float = external {}, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void = external {}

    # Draws a cylinder at the named location, and using the provided draw parameters.
    DrawCylinder<native><public>(Start:(/Verse.org/SpatialMath:)vector3, End:(/Verse.org/SpatialMath:)vector3, ?NumSegments:int = external {}, ?Radius:float = external {}, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void

    # Draws a cylinder at the named location, and using the provided draw parameters.
    DrawCylinder<public>(Start:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, End:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, ?NumSegments:int = external {}, ?Radius:float = external {}, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void = external {}

    # Draws a line from Start to End locations, and using the provided draw parameters.
    DrawLine<native><public>(Start:(/Verse.org/SpatialMath:)vector3, End:(/Verse.org/SpatialMath:)vector3, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void

    # Draws a line from Start to End locations, and using the provided draw parameters.
    DrawLine<public>(Start:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, End:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void = external {}

    # Draws a point at the named location, and using the provided draw parameters.
    DrawPoint<native><public>(Position:(/Verse.org/SpatialMath:)vector3, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void

    # Draws a point at the named location, and using the provided draw parameters.
    DrawPoint<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void = external {}

    # Draws an arrow pointing from Start to End locations, and using the provided draw parameters.
    DrawArrow<native><public>(Start:(/Verse.org/SpatialMath:)vector3, End:(/Verse.org/SpatialMath:)vector3, ?ArrowSize:float = external {}, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void

    # Draws an arrow pointing from Start to End locations, and using the provided draw parameters.
    DrawArrow<public>(Start:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, End:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, ?ArrowSize:float = external {}, ?Color:color = external {}, ?Thickness:float = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {})<transacts>:void = external {}

    # Draws a 3D text using the provided draw parameters.
    DrawText<native><public>(Text:string, Position:(/Verse.org/SpatialMath:)vector3, ?Color:color = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {}, ?FontScale:float = external {}, ?DrawDropShadow:logic = external {})<transacts>:void

    # Draws a 3D text using the provided draw parameters.
    DrawText<public>(Text:string, Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, ?Color:color = external {}, ?DrawDurationPolicy:debug_draw_duration_policy = external {}, ?Duration:float = external {}, ?FontScale:float = external {}, ?DrawDropShadow:logic = external {})<transacts>:void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Channel` | `Channel<native><public>:subtype(debug_draw_channel) = external {}` | Channel will be used to clear specific debug draw. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [ShowChannel](ShowChannel.md) | Show Debug Draw for the channel for all users. |
| [HideChannel](HideChannel.md) | Hide Debug Draw for the channel for all users. |
| [ClearChannel](ClearChannel.md) | Clears all debug draw for the channel. |
| [Clear](Clear.md) | Clears all debug draw from this debug_draw instance. |
| [DrawSphere](DrawSphere.md) | Draws a sphere at the named location, and using the provided draw parameters. |
| [DrawBox](DrawBox.md) | Draws a box at the named location, and using the provided draw parameters |
| [DrawCapsule](DrawCapsule.md) | Draws a capsule at the named location, and using the provided draw parameters. |
| [DrawCone](DrawCone.md) | Draws a cone at the named location, and using the provided draw parameters. |
| [DrawCylinder](DrawCylinder.md) | Draws a cylinder at the named location, and using the provided draw parameters. |
| [DrawLine](DrawLine.md) | Draws a line from Start to End locations, and using the provided draw parameters. |
| [DrawPoint](DrawPoint.md) | Draws a point at the named location, and using the provided draw parameters. |
| [DrawArrow](DrawArrow.md) | Draws an arrow pointing from Start to End locations, and using the provided draw parameters. |
| [DrawText](DrawText.md) | Draws a 3D text using the provided draw parameters. |
