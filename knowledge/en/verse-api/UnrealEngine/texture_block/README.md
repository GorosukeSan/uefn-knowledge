# texture_block
> Summary: Shows a texture on the screen. Use it for icons, maps and picture cards.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## When to use it
Choose this to show one picture. For a plain colored box use [color_block](../color_block/README.md), and for a picture that changes by calculation, such as a moving pattern or a gauge, use [material_block](../material_block/README.md).

`DefaultImage` has no default, so you cannot create the block without a texture. If the picture is optional, take a `?texture` and create the block only when it holds something.

## How to use it
This example shows an icon at the top left of everyone's screen and changes its picture and color when the mission starts. Set both images in the editor.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Assets }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

mission_icon_device := class(creative_device):

    @editable
    LockedImage:?texture = false

    @editable
    OpenImage:?texture = false

    @editable
    MissionStart:trigger_device = trigger_device{}

    var IsOpen:logic = false

    # One widget per player
    var Icons:[player]texture_block = map{}

    OnBegin<override>()<suspends>:void =
        GetPlayspace().PlayerAddedEvent().Subscribe(ShowIcon)
        for (Player : GetPlayspace().GetPlayers()):
            ShowIcon(Player)
        MissionStart.TriggeredEvent.Await()
        set IsOpen = true
        for (Icon : Icons):
            Refresh(Icon)

    ShowIcon(Player:player):void =
        if (Image := LockedImage?, PlayerUI := GetPlayerUI[Player]):
            Icon := texture_block:
                DefaultImage := Image
                DefaultTint := NamedColors.DimGray
                DefaultDesiredSize := vector2{X := 64.0, Y := 64.0}
            if (set Icons[Player] = Icon) {}
            Refresh(Icon)
            Slot := MakeCanvasSlot(Icon, vector2{X := 40.0, Y := 40.0})
            PlayerUI.AddWidget(canvas{Slots := array{Slot}})

    Refresh(Icon:texture_block):void =
        if (IsOpen?, Image := OpenImage?):
            Icon.SetImage(Image)
            Icon.SetTint(NamedColors.White)
```

`SetImage` swaps the picture, so you do not need a new widget per state. The color of `SetTint` is multiplied with the image: red on a four-colored image left only its red part (v44.00). Draw icons in white if you want them to take exactly the color you give.

## Behavior and notes
### The size does not come from the image
Without a size, the picture appears at 32×32 whatever its resolution is, so always write `DefaultDesiredSize`. It takes effect where the container fits the widget, such as a canvas with `SizeToContent := true`. In a `Fill` slot the widget takes the size of the slot ([explained for color_block](../color_block/README.md)).

`SetDesiredSize` does not limit the value. Negative numbers go through as they are, so `Clamp` a calculated size first.

### Filling an area with a repeated image
An image smaller than its area is stretched by default (`Stretch`). To repeat a pattern, pass the horizontal and then the vertical setting, as in `SetTiling(image_tiling.Repeat, image_tiling.Repeat)`.

### Do not compare colors you read
The default tint is white, but `GetTint()` returns (1.000018, 0.999926, 0.999927), not exactly 1 (v44.00). Do not use it to check a state.

## Declaration
```verse
# A widget to display a texture.
texture_block<native><public> := class(widget):
    # The image to render. Used only during initialization of the widget and not modified by SetImage.
    DefaultImage<native><public>:texture

    # Tinting applied to the image. Used only during initialization of the widget and not modified by SetTint.
    DefaultTint<native><public>:color = external {}

    # The size this widget desired to be displayed in. Used only during initialization of the widget and not modified by SetDesiredSize.
    DefaultDesiredSize<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

    # The horizontal tiling option. Used only during initialization of the widget and not modified by SetTiling.
    DefaultHorizontalTiling<native><public>:image_tiling = external {}

    # The vertical tiling option. Used only during initialization of the widget and not modified by SetTiling.
    DefaultVerticalTiling<native><public>:image_tiling = external {}

    # Sets the image to render.
    SetImage<native><public>(InImage:texture):void

    # Gets the image to render.
    GetImage<native><public>():texture

    # Sets the tint applied to the image.
    SetTint<native><public>(InColor:color):void

    # Gets the tint applied to the image.
    GetTint<native><public>():color

    # Sets the size this widget desired to be displayed in.
    SetDesiredSize<native><public>(InDesiredSize:(/UnrealEngine.com/Temporary/UI:)vector2):void

    # Gets the size this widget desired to be displayed in.
    GetDesiredSize<native><public>():(/UnrealEngine.com/Temporary/UI:)vector2

    # Sets the tiling option when the image is smaller than the allocated size.
    SetTiling<native><public>(InHorizontalTiling:image_tiling, InVerticalTiling:image_tiling):void

    # Gets the tiling option.
    GetTiling<native><public>():tuple(image_tiling, image_tiling)
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `DefaultImage` | `texture` | The image to show. Required. |
| `DefaultTint` | `color` | Color multiplied with the image at creation. Defaults to white (no change). |
| `DefaultDesiredSize` | `(/UnrealEngine.com/Temporary/UI:)vector2` | Desired size at creation (px). Defaults to 32×32. |
| `DefaultHorizontalTiling` | `image_tiling` | How the width is filled at creation ([image_tiling](../image_tiling/README.md)). Defaults to `Stretch`. |
| `DefaultVerticalTiling` | `image_tiling` | How the height is filled at creation. Defaults to `Stretch`. |

## Functions
| Function | Description |
| --- | --- |
| `SetImage` | Replaces the image. |
| `GetImage` | Returns the image being shown. |
| `SetTint` | Changes the color multiplied with the image. |
| `GetTint` | Returns that color as ACES 2065-1 values. |
| `SetDesiredSize` | Changes the desired size (px). |
| `GetDesiredSize` | Returns the desired size. |
| `SetTiling` | Changes how an image smaller than its area fills it: horizontal, then vertical. |
| `GetTiling` | Returns the settings as a (horizontal, vertical) tuple. |

## Related
- [Building UI in Verse only](../../../uefn/03_UI_Presentation/VerseOnlyUI.md)
- [image_tiling](../image_tiling/README.md)
