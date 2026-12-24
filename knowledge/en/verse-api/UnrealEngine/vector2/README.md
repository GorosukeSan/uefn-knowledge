# vector2

> Summary: A value with two decimal numbers, `X` and `Y`. You will mostly use it for positions, sizes and alignment points in UI.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## When to use it
It appears most often around [canvas_slot](../canvas_slot/README.md). The meaning depends on where you pass it.

| Where | Meaning of `X` and `Y` |
| --- | --- |
| Position and size | Length on a 1920x1080 basis. X is positive to the right, Y downward |
| `Minimum` and `Maximum` of `anchors` | Fraction of the screen (0 to 1) |
| `Alignment` | Fraction within the widget (0 to 1) |
| `DefaultDesiredSize` of `texture_block` and others | The size you want |

## How to use it
This device computes grid positions and lays out squares in three columns.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

square_grid_device := class(creative_device):

    @editable
    ShowButton:button_device = button_device{}

    Columns:int = 3
    SquareCount:int = 6
    TopLeft:vector2 = vector2{X := 100.0, Y := 100.0}
    SquareSize:vector2 = vector2{X := 80.0, Y := 80.0}
    # Distance to the next cell (square plus gap)
    CellStep:vector2 = vector2{X := 96.0, Y := 96.0}

    OnBegin<override>()<suspends>:void =
        ShowButton.InteractedWithEvent.Subscribe(OnPressed)

    # Shown separately per player, so nobody waits while another player is looking
    OnPressed(Agent:agent):void =
        if (PlayerUI := GetPlayerUI[player[Agent]]):
            spawn{ShowGrid(PlayerUI)}

    ShowGrid(PlayerUI:player_ui)<suspends>:void =
        Grid := MakeGrid()
        PlayerUI.AddWidget(Grid)
        defer:
            PlayerUI.RemoveWidget(Grid)
        Sleep(5.0)

    MakeGrid():canvas =
        Slots := for:
            Index := 0..SquareCount - 1
            Column := Mod[Index, Columns]
            Row := Quotient[Index, Columns]
        do:
            Position := TopLeft + vector2{X := CellStep.X * Column, Y := CellStep.Y * Row}
            MakeCanvasSlot(color_block{DefaultColor := NamedColors.Orange}, Position, ?Size := SquareSize)
        canvas{Slots := Slots}
```

The spacing of one cell is multiplied by the column and row numbers and added to the top left position. `X` and `Y` need different multipliers, so each component is written out. To multiply both by the same number, write `CellStep * 2.0`.

## Behavior and notes
- The math functions are in `/UnrealEngine.com/Temporary/UI`. If the same file also has a `using` for `/UnrealEngine.com/Temporary/SpatialMath`, `Lerp`, `+` and others become ambiguous and give error 3518. In UI files, use only `UI`.
- `MakeUnitVector[]` fails when the length is close to 0 or the value contains `NaN` or `Inf`. Unlike the `/Verse.org` version for `vector3`, you can branch on the failure.
- For whole numbers there is [vector2i](../vector2i/README.md). Convert with `ToVector2` and `ToVector2i[]`. The latter truncates toward 0.
- It can be stored in save data.

## Declaration
```verse
# 2-dimensional vector with `float` components.
(/UnrealEngine.com/Temporary/UI:)vector2<native><public> := struct<concrete><computes><persistable><predicts>:
```

Extension functions:

```verse
# Makes a unit length `vector2` pointing in the same direction of `V`.
# Fails if `V.IsAlmostZero[] or not V.IsFinite[]`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2).(/UnrealEngine.com/Temporary/SpatialMath:)MakeUnitVector<public>()<decides><reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a unit length `vector2` pointing in the same direction of `V`.
# Fails if `V.IsAlmostZero[] or not V.IsFinite[]`.
(V:(/UnrealEngine.com/Temporary/UI:)vector2).(/UnrealEngine.com/Temporary/UI:)MakeUnitVector<public>()<decides><reads>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

# Returns the length of `V`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2).(/UnrealEngine.com/Temporary/SpatialMath:)Length<public>()<reads>:float = external {}

@available {MinUploadedAtFNVersion := 4400}
# Returns the length of `V`.
(V:(/UnrealEngine.com/Temporary/UI:)vector2).(/UnrealEngine.com/Temporary/UI:)Length<public>()<reads>:float = external {}

# Returns the squared length of `V`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2).(/UnrealEngine.com/Temporary/SpatialMath:)LengthSquared<public>()<reads>:float = external {}

@available {MinUploadedAtFNVersion := 4400}
# Returns the squared length of `V`.
(V:(/UnrealEngine.com/Temporary/UI:)vector2).(/UnrealEngine.com/Temporary/UI:)LengthSquared<public>()<reads>:float = external {}

# Returns `V` if all components are finite.
# Fails if any of the components are not finite.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2).(/UnrealEngine.com/Temporary/SpatialMath:)IsFinite<public>()<computes><decides>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Returns `V` if all components are finite.
# Fails if any of the components are not finite.
(V:(/UnrealEngine.com/Temporary/UI:)vector2).(/UnrealEngine.com/Temporary/UI:)IsFinite<public>()<computes><decides>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

# Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2).(/UnrealEngine.com/Temporary/SpatialMath:)IsAlmostZero<public>(AbsoluteTolerance:float)<computes><decides>:void = external {}

@available {MinUploadedAtFNVersion := 4400}
# Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`.
(V:(/UnrealEngine.com/Temporary/UI:)vector2).(/UnrealEngine.com/Temporary/UI:)IsAlmostZero<public>(AbsoluteTolerance:float)<computes><decides>:void = external {}
```

## Fields and functions
| Name | Description |
| --- | --- |
| `X`, `Y` | The two components. 0 when omitted. |
| `V.Length()`, `V.LengthSquared()` | Length, squared length. |
| `V.MakeUnitVector[]` | Same direction with length 1. Fails when there is no direction. |
| `V.IsAlmostZero[Tolerance]` | Succeeds if both components are within `Tolerance` of 0. |
| `V.IsFinite[]` | Returns `V` if it has no `NaN` or `Inf`. Fails otherwise. |

## Related
- [canvas_slot (how placement works)](../canvas_slot/README.md)
- [Building UI in Verse only](../../../uefn/03_UI_Presentation/VerseOnlyUI.md)
