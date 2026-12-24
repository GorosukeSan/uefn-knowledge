# UI (module-level functions and values)
> Summary: The module for building screens in Verse. Besides widgets such as `canvas` and `button`, it holds `GetPlayerUI` to get a player's screen, `MakeCanvasSlot` to place a widget, and the math for `vector2`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## Which part you need
| What you want | What to use |
| --- | --- |
| Show or remove something on a player's screen | [player_ui](../player_ui/README.md), obtained with `GetPlayerUI` |
| Place a widget at a position | [canvas](../canvas/README.md) and [MakeCanvasSlot](MakeCanvasSlot.md) |
| Line widgets up in a row or a column | [stack_box](../stack_box/README.md) |
| Stack widgets on top of each other | [overlay](../overlay/README.md) |
| Text and ready-made buttons | [text_block](../../Fortnite/text_block/README.md), `button_loud` and others in `/Fortnite.com/UI` |

Text and the styled buttons live in `/Fortnite.com/UI`, so a file that builds a screen usually needs both modules.

## How to use it
This example shows the seconds until the start to everyone, including players who join later, and removes them at 0. The steps are the same for any screen.

1. Get the player's screen with `GetPlayerUI[Player]`
2. Create the widgets, put them into a container such as `canvas`, and pass the outermost one to `AddWidget`
3. Change the content with `Set…` functions such as `SetText`
4. Pass the same widget you added to `RemoveWidget`

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

StartText<localizes>(Seconds:int):message = "Starts in {Seconds} seconds"

start_countdown_device := class(creative_device):

    var SecondsLeft:int = 10

    OnBegin<override>()<suspends>:void =
        GetPlayspace().PlayerAddedEvent().Subscribe(OnPlayerAdded)
        for (Player : GetPlayspace().GetPlayers()):
            OnPlayerAdded(Player)
        loop:
            Sleep(1.0)
            set SecondsLeft -= 1
            if (SecondsLeft <= 0):
                break

    OnPlayerAdded(Player:player):void =
        if (SecondsLeft > 0, PlayerUI := GetPlayerUI[Player]):
            spawn{ShowCountdown(PlayerUI)}

    ShowCountdown(PlayerUI:player_ui)<suspends>:void =
        # Create the widgets for each player
        Label := text_block{DefaultTextColor := NamedColors.White}
        Backdrop := color_block{DefaultColor := NamedColors.Black, DefaultOpacity := 0.6}
        Panel := overlay:
            Slots := array:
                overlay_slot:
                    HorizontalAlignment := horizontal_alignment.Fill
                    VerticalAlignment := vertical_alignment.Fill
                    Widget := Backdrop
                overlay_slot:
                    Padding := margin{Left := 24.0, Top := 12.0, Right := 24.0, Bottom := 12.0}
                    Widget := Label
        PanelSlot := MakeCanvasSlot(Panel, vector2{X := 40.0, Y := 40.0})
        Screen := canvas{Slots := array{PanelSlot}}
        PlayerUI.AddWidget(Screen)
        # Remove what was added once the loop ends at 0
        defer:
            PlayerUI.RemoveWidget(Screen)
        loop:
            if (SecondsLeft <= 0):
                break
            Label.SetText(StartText(SecondsLeft))
            Sleep(0.1)
```

`GetPlayerUI[Player]` fails when the player has no screen associated with them. If the display may skip such a player, an `if` like the one above is enough.

For a screen with buttons to press, also pass a `player_ui_slot` when you add it. There is an example in [player_ui](../player_ui/README.md).

## When something is missing or out of place
| Problem | Common cause and fix |
| --- | --- |
| The text cannot be seen | Text is black unless you set a color. Write `DefaultTextColor` ([text_block](../../Fortnite/text_block/README.md)) |
| A picture or rectangle is tiny | The size is 32×32 unless you set one. Write `DefaultDesiredSize` ([texture_block](../texture_block/README.md)) |
| The background does not grow with the text | Set both alignments of its slot to `Fill` ([overlay](../overlay/README.md)) |
| The width and height in a `canvas_slot` have no effect | Set `SizeToContent := false` ([canvas_slot](../canvas_slot/README.md)) |
| Something meant for the center or the right edge is off | Set `Alignment` as well as `Anchors` ([canvas_slot](../canvas_slot/README.md)) |
| The left or right edges of a list do not line up | Slots center their content by default. Write `Left` or `Fill` ([stack_box_slot](../stack_box_slot/README.md)) |
| Text wraps into a narrow column after `SetText` | Set `HorizontalAlignment` of the slot to `Fill` ([text_block](../../Fortnite/text_block/README.md)) |
| A button cannot be pressed | Set `InputMode` to `All` ([player_ui_slot](../player_ui_slot/README.md)) |
| A controller cannot select anything | Call `SetFocus` on a button inside after adding the screen ([player_ui](../player_ui/README.md)) |
| It is hidden behind another screen | Raise `ZOrder` in `player_ui_slot` |
| It does not go away | Check that `RemoveWidget` gets the very widget you added ([player_ui](../player_ui/README.md)) |
| Players cannot see different content | Create widgets for each player instead of sharing them |

## Behavior and notes
### Math on vector2
`+`, `-`, `*` and `/` work per component. `Lerp` does not limit its ratio to 0–1: passing 2 goes past the target and -1 comes out on the other side. `Clamp` the ratio of a movement before you pass it.

`V / 0.0` does not fail; the components become `Inf`. When you divide by a calculated value, check that it is not 0 first.

`ReflectVector[]` fails when `SurfaceNormal` has no length. The length does not need to be 1: `(0, 2)` gave the same result as `(0, 1)` (v44.00).

### Converting decimals to integers
`ToVector2i[]` truncates toward 0, so 2.7 becomes 2 and -2.7 becomes -2. `NaN` can be handled as a failure, but a value too large for `int` (1e30) did not fail: the session stopped with `ErrRuntime_IntegerBoundsExceeded` (v44.00). `Clamp` calculated values to a safe range before converting.

### Checking whether two values are the same
Compare `vector2i` values such as grid cells with `Equals[A, B]`. For the decimal `vector2`, pass the difference you accept, as in `IsAlmostEqual[A, B, 0.01]`. A difference of exactly the tolerance also succeeds.

### Error 3518
If the same file also has `using { /UnrealEngine.com/Temporary/SpatialMath }`, the compiler cannot decide which `Lerp` or `+` you mean and reports error 3518 ([how to fix it](../../../uefn/03_UI_Presentation/VerseOnlyUI.md), section 8).

## Declaration
```verse
# Returns the `player_ui` associated with `Player`.
# Fails if there is no `player_ui` associated with `Player`.
GetPlayerUI<native><public>(Player:player)<transacts><decides>:player_ui

# Make a canvas slot for fixed position widget.
# If Size is set, then the Offsets is calculated and the SizeToContent is set to false.
# If Size is not set, then Right and Bottom are set to zero and are not used. The widget size will be automatically calculated. The SizeToContent is set to true.
# The widget is not anchored and will not move if the parent is resized.
# The Anchors is set to zero.
MakeCanvasSlot<native><public>(Widget:widget, Position:(/UnrealEngine.com/Temporary/UI:)vector2, ?Size:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}, ?ZOrder:type {_X:int where 0 <= _X, _X <= 2147483647} = external {}, ?Alignment:(/UnrealEngine.com/Temporary/UI:)vector2 = external {})<computes>:canvas_slot

@available {MinUploadedAtFNVersion := 4400}
# Returns the Euclidean distance between `V1` and `V2`.
(/UnrealEngine.com/Temporary/UI:)Distance<public>(V1:(/UnrealEngine.com/Temporary/UI:)vector2, V2:(/UnrealEngine.com/Temporary/UI:)vector2)<reads>:float = external {}

@available {MinUploadedAtFNVersion := 4400}
# Returns the squared Euclidean distance between `V1` and `V2`.
(/UnrealEngine.com/Temporary/UI:)DistanceSquared<public>(V1:(/UnrealEngine.com/Temporary/UI:)vector2, V2:(/UnrealEngine.com/Temporary/UI:)vector2)<reads>:float = external {}

@available {MinUploadedAtFNVersion := 4400}
# Returns the dot product of `V1` and `V2`.
(/UnrealEngine.com/Temporary/UI:)DotProduct<public>(V1:(/UnrealEngine.com/Temporary/UI:)vector2, V2:(/UnrealEngine.com/Temporary/UI:)vector2)<reads>:float = external {}

@available {MinUploadedAtFNVersion := 4400}
# Returns the dot product of `V1` and `V2`.
(/UnrealEngine.com/Temporary/UI:)DotProduct<public>(V1:(/UnrealEngine.com/Temporary/UI:)vector2i, V2:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes><predicts>:int = external {}

@available {MinUploadedAtFNVersion := 4400}
# Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite.
# Returns `From*(1 - Parameter) + To*Parameter`.
(/UnrealEngine.com/Temporary/UI:)Lerp<public>(From:(/UnrealEngine.com/Temporary/UI:)vector2, To:(/UnrealEngine.com/Temporary/UI:)vector2, Parameter:float)<reads>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by inverting the `SurfaceNormal` component of `Direction`.
# Fails if `not SurfaceNormal.MakeUnitVector[]`.
(/UnrealEngine.com/Temporary/UI:)ReflectVector<public>(Direction:(/UnrealEngine.com/Temporary/UI:)vector2, SurfaceNormal:(/UnrealEngine.com/Temporary/UI:)vector2)<decides><reads>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other.
(/UnrealEngine.com/Temporary/UI:)IsAlmostEqual<public>(V1:(/UnrealEngine.com/Temporary/UI:)vector2, V2:(/UnrealEngine.com/Temporary/UI:)vector2, AbsoluteTolerance:float)<computes><decides>:void = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` that is component-wise equal to `V1` and `V2`.
# Fails if any component of `V1` does not equal the corresponding component of `V2`.
(/UnrealEngine.com/Temporary/UI:)Equals<public>(V1:(/UnrealEngine.com/Temporary/UI:)vector2i, V2:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes><decides><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by converting the components of `V` to `float`s.
(/UnrealEngine.com/Temporary/UI:)ToVector2<public>(V:(/UnrealEngine.com/Temporary/UI:)vector2i)<transacts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by component-wise truncation of `V` to `ints`s.
(/UnrealEngine.com/Temporary/UI:)ToVector2i<public>(V:(/UnrealEngine.com/Temporary/UI:)vector2)<decides><reads>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `string` representation of `V`.
(/UnrealEngine.com/Temporary/UI:)ToString<public>(V:(/UnrealEngine.com/Temporary/UI:)vector2)<reads>:string = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `string` representation of `V`.
(/UnrealEngine.com/Temporary/UI:)ToString<public>(V:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes><predicts>:string = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by component-wise addition of `Left` and `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'+'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2, Right:(/UnrealEngine.com/Temporary/UI:)vector2)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by component-wise addition of `Left` and `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'+'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2i, Right:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by component-wise subtraction of `Right` from `Left`.
(/UnrealEngine.com/Temporary/UI:)operator'-'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2, Right:(/UnrealEngine.com/Temporary/UI:)vector2)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by component-wise subtraction of `Right` from `Left`.
(/UnrealEngine.com/Temporary/UI:)operator'-'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2i, Right:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by component-wise multiplication of `Left` and `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'*'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2, Right:float)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by multiplying the components of `Right` by `Left`.
(/UnrealEngine.com/Temporary/UI:)operator'*'<public>(Left:float, Right:(/UnrealEngine.com/Temporary/UI:)vector2)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by multiplying the components of `Left` by `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'*'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2i, Right:int)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by multiplying the components of `Right` by `Left`.
(/UnrealEngine.com/Temporary/UI:)operator'*'<public>(Left:int, Right:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by dividing the components of `Left` by `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'/'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2, Right:float)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by component-wise division of `Left` by `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'/'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2, Right:(/UnrealEngine.com/Temporary/UI:)vector2)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by inverting the signs of `Operand`.
(/UnrealEngine.com/Temporary/UI:)prefix'-'<public>(Operand:(/UnrealEngine.com/Temporary/UI:)vector2)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by inverting the signs of `Operand`.
(/UnrealEngine.com/Temporary/UI:)prefix'-'<public>(Operand:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `GetPlayerUI` | Returns the player's screen (`player_ui`). Fails if there is none. |
| [MakeCanvasSlot](MakeCanvasSlot.md) | Makes a `canvas_slot` from a position and a size. |
| `Distance`, `DistanceSquared` | The distance between two points, and its square. The square is enough for comparing distances. |
| `DotProduct` | Dot product. Returns an `int` for two `vector2i` values. |
| `Lerp` | Finds the value between two values by ratio. Ratios outside 0–1 also work. |
| `ReflectVector` | Returns the direction after bouncing off a surface. Fails if the normal has no length. |
| `IsAlmostEqual` | Succeeds if both components differ by no more than the tolerance. |
| `Equals` | Succeeds if two `vector2i` values are the same, and returns that value. |
| `ToVector2` | Converts a `vector2i` to a `vector2`. |
| `ToVector2i` | Converts to a `vector2i`, truncating toward 0. Fails for `NaN`. |
| `ToString` | Makes a string for logging, in the form `{x=3.000000,y=4.000000}`. |

## Related
- [player_ui (showing and removing widgets)](../player_ui/README.md)
- [vector2](../vector2/README.md)
- [Building UI in Verse only](../../../uefn/03_UI_Presentation/VerseOnlyUI.md)
