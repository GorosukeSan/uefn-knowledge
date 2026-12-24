# debug_draw

> Summary: A development tool that draws lines, spheres, boxes, arrows and text in the level. Use it to see things that are normally invisible, such as ranges or where an NPC is heading.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/Diagnostics`

## How to use it
This connects the points of a patrol route with arrows.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Colors }
using { /Verse.org/SpatialMath }

route_channel := class(debug_draw_channel){}

ShowRoute(Points:[]vector3):void =
    Drawer := debug_draw{Channel := route_channel}
    Drawer.ClearChannel()
    for (Index -> Point : Points):
        Drawer.DrawSphere(Point, ?Radius := 20.0, ?DrawDurationPolicy := debug_draw_duration_policy.Persistent)
        if (Next := Points[Index + 1]):
            Drawer.DrawArrow(Point, Next, ?Color := NamedColors.Yellow, ?DrawDurationPolicy := debug_draw_duration_policy.Persistent)
```

How long a shape stays is set by [debug_draw_duration_policy](../debug_draw_duration_policy/README.md). Shapes that stay forever pile up when you draw again, so the code clears them first with `ClearChannel()`.

## Behavior and notes
### Separate things by channel
A channel groups what you draw. Make a class based on `debug_draw_channel` for each purpose, such as routes and hit areas, and you can hide or clear one without the other.

- `HideChannel()` and `ShowChannel()` hide or show the channel for everyone
- `ClearChannel()` removes everything drawn on the channel
- `Clear()` removes only what this `debug_draw` drew

### Coordinate types
Positions can be either `vector3`, from `/Verse.org/SpatialMath` or `/UnrealEngine.com/Temporary/SpatialMath`.

### When nothing appears
Turn on both "Debug" and "Verse Debug Draw" in Island Settings in UEFN. The shapes show only while you play in a session, not in a published island or in the UEFN viewport. The setting is per user, so everyone testing with you has to turn it on too.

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
| Field | Type | Description |
| --- | --- | --- |
| `Channel` | `subtype(debug_draw_channel)` | The channel to draw on |

## Functions
| Function | Description |
| --- | --- |
| `DrawPoint` | Draws a point |
| `DrawLine` | Draws a line between two points |
| `DrawArrow` | Draws an arrow from start to end |
| `DrawSphere` | Draws a sphere |
| `DrawBox` | Draws a box |
| `DrawCapsule` | Draws a capsule |
| `DrawCylinder` | Draws a cylinder |
| `DrawCone` | Draws a cone |
| `DrawText` | Draws text in the level |
| `ShowChannel` | Shows the channel to everyone |
| `HideChannel` | Hides the channel from everyone |
| `ClearChannel` | Clears the channel |
| `Clear` | Clears what this `debug_draw` drew |

## Related
- [debug_draw_duration_policy](../debug_draw_duration_policy/README.md)
- [log](../log/README.md)
- [Official documentation: debug draw](https://dev.epicgames.com/documentation/en-us/uefn/debug-your-game-with-debug-draw-in-verse)
