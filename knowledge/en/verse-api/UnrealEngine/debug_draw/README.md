# debug_draw

> Summary: debug draw class to draw debug shapes on screen.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/Diagnostics`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# debug draw class to draw debug shapes on screen.
debug_draw<native><public> := class:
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
