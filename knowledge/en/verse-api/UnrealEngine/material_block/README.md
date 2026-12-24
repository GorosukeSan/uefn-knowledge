# material_block
> Summary: Shows a material on the screen. Use it for looks a single image cannot give, such as a round gauge or a glowing frame.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## When to use it
To show a picture as it is, [texture_block](../texture_block/README.md) is enough. Choose this when parameters of a material change the look, such as a circle that empties with a ratio or a flowing pattern.

`DefaultImage` takes a material of your project as a Verse class. Parameters the material exposes become fields of that class ([changing material parameters from Verse](../../../uefn/03_UI_Presentation/MaterialParametersFromVerse.md)).

## How to use it
This example darkens an icon during a cooldown, on the screen of the player who pressed the button. Set a material of your project in `Look` in the editor.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Assets }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

cooldown_icon_device := class(creative_device):

    @editable
    SkillButton:button_device = button_device{}

    # Material used for the icon
    @editable
    Look:?material = false

    @editable
    CooldownSeconds:float = 3.0

    OnBegin<override>()<suspends>:void =
        GetPlayspace().PlayerAddedEvent().Subscribe(ShowIcon)
        for (Player : GetPlayspace().GetPlayers()):
            ShowIcon(Player)

    ShowIcon(Player:player):void =
        if (Image := Look?, PlayerUI := GetPlayerUI[Player]):
            Icon := material_block:
                DefaultImage := Image
                DefaultDesiredSize := vector2{X := 96.0, Y := 96.0}
            Slot := MakeCanvasSlot(Icon, vector2{X := 40.0, Y := 40.0})
            PlayerUI.AddWidget(canvas{Slots := array{Slot}})
            spawn{WatchSkill(Player, Icon)}

    WatchSkill(Player:player, Icon:material_block)<suspends>:void =
        loop:
            Agent := SkillButton.InteractedWithEvent.Await()
            if (Agent = Player):
                Icon.SetTint(NamedColors.DimGray)
                Sleep(CooldownSeconds)
                Icon.SetTint(NamedColors.White)
```

The color of `SetTint` is multiplied with the color of the material: red on a magenta material gave red (v44.00). You can darken it or shift its color without touching the material.

## Behavior and notes
- Without a size it appears at 32×32, so always write `DefaultDesiredSize`.
- If you plan to go back to the original material, keep it in your own variable instead of relying on `DefaultImage`. The digest says `SetImage` does not modify it, but after passing the same material with a different parameter value to `SetImage`, the parameter of `DefaultImage` read the new value too (v44.00).
- `SetDesiredSize` does not limit the value; negative numbers go through as they are.
- `GetTint` returns ACES 2065-1 values. The numbers differ from the color you set, so do not use them to check a state.

## Declaration
```verse
# A widget to display a material.
material_block<native><public> := class(widget):
    # The image to render. Used only during initialization of the widget and not modified by SetImage.
    DefaultImage<native><public>:material

    # Tinting applied to the image. Used only during initialization of the widget and not modified by SetTint.
    DefaultTint<native><public>:color = external {}

    # The size this widget desired to be displayed in. Used only during initialization of the widget and not modified by SetDesiredSize.
    DefaultDesiredSize<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

    # Sets the image to render.
    SetImage<native><public>(InImage:material):void

    # Gets the image to render.
    GetImage<native><public>():material

    # Sets the tint applied to the image.
    SetTint<native><public>(InColor:color):void

    # Gets the tint applied to the image.
    GetTint<native><public>():color

    # Sets the size this widget desired to be displayed in.
    SetDesiredSize<native><public>(InDesiredSize:(/UnrealEngine.com/Temporary/UI:)vector2):void

    # Gets the size this widget desired to be displayed in.
    GetDesiredSize<native><public>():(/UnrealEngine.com/Temporary/UI:)vector2
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `DefaultImage` | `material` | The material to show. Required. |
| `DefaultTint` | `color` | Color multiplied at creation. Defaults to white (no change). |
| `DefaultDesiredSize` | `(/UnrealEngine.com/Temporary/UI:)vector2` | Desired size at creation (px). Defaults to 32×32. |

## Functions
| Function | Description |
| --- | --- |
| `SetImage` | Replaces the material. |
| `GetImage` | Returns the material being shown. |
| `SetTint` | Changes the color multiplied with the material. |
| `GetTint` | Returns that color. |
| `SetDesiredSize` | Changes the desired size (px). |
| `GetDesiredSize` | Returns the desired size. |

## Related
- [texture_block](../texture_block/README.md)
- [color_block (where the size takes effect)](../color_block/README.md)
