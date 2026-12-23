# UI without a WBP (built with Verse only)

> Summary: How to build a HUD or debug panel with only Verse's `canvas` / `text_block` / `button_loud` and the like, without creating a Widget Blueprint. Covers adding `canvas_slot`s one at a time, canceling the return value of `Subscribe`, a referencer class for when `widget` cannot be @editable, Highlight on custom buttons, and the 3518 caused by `vector2` moving to the UI module in v44.00.
> Applies to: UEFN v44.00 | Confidence: the mark differs per item. The samples in sections 1, 2 and 4 are type-checked only, section 6 is Partially verified, section 7 is Unverified, section 8 (vector2) is Build-verified, sections 9 and 10 are Unverified (public information), section 11 is Verified (v44.10), and the rest is Official docs (digest declarations)

## Problem / Background
- WBPs have many constraints when created through MCP ([UMGAuthoringViaMCP](UMGAuthoringViaMCP.md)) and are heavy for debug UIs you want to mass-produce.
- The `widget` type cannot be `@editable`.

## Solution

### 1. Add canvas_slots to a canvas one at a time
- `AddWidget` a `canvas{}` to `GetPlayerUI[Player]`. Do not pass the contents of the canvas as an array literal; add them one at a time with `Root.AddWidget(canvas_slot{...})`.
- To place it centered at a screen-ratio position, use anchors Min = Max = (X, Y), `Alignment = (0.5, 0.5)` and `SizeToContent = true`.
- Hold the displayed `player_ui` / `canvas` / parts in options, always call `Hide()` at the start of `Show` (rebuild), and also `Hide()` in `OnEndSimulation`.

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }

# A component that shows only one HUD. It always removes the previous one first, and also removes it at the end of the simulation
hud_component<public> := class<final_super>(component):
    var ShownUI:?player_ui = false
    var ShownRoot:?canvas = false

    MakeSlot(Widget:widget, X:float, Y:float):canvas_slot =
        canvas_slot:
            Anchors := anchors{Minimum := vector2{X := X, Y := Y}, Maximum := vector2{X := X, Y := Y}}
            Alignment := vector2{X := 0.5, Y := 0.5}
            SizeToContent := true
            Widget := Widget

    # Caller: for example a handler for an event that wants to show the HUD. Label is a text_block made by the caller
    Show<public>(Player:player, Label:text_block):void =
        Hide()   # always remove first (so repeated calls do not show it twice)
        if (PlayerUI := GetPlayerUI[Player]):
            Root := canvas{}
            Root.AddWidget(MakeSlot(Label, 0.5, 0.1))
            PlayerUI.AddWidget(Root)
            set ShownUI = option{PlayerUI}
            set ShownRoot = option{Root}

    Hide<public>():void =
        if (PlayerUI := ShownUI?, Root := ShownRoot?):
            PlayerUI.RemoveWidget(Root)
        set ShownUI = false
        set ShownRoot = false

    OnEndSimulation<override>():void =
        Hide()
        (super:)OnEndSimulation()
```

### 2. Subscribe to buttons, and cancel when removed
- Keep the return value of `button_loud.OnClick().Subscribe(Handler)` and call `Cancel()` when the Widget is removed (in your own cleanup function, not an Epic event).

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }

# A component that subscribes to a button and cancels when it is removed
button_example_component<public> := class<final_super>(component):
    var Subscription:?cancelable = false

    # Caller: when showing the screen. Button is a button_loud made by the caller
    Attach<public>(Button:button_loud):void =
        Detach()
        Handle := Button.OnClick().Subscribe(OnClicked)
        set Subscription = option{Handle}

    # Caller: when removing the screen (your own cleanup function and so on)
    Detach<public>():void =
        if (Handle := Subscription?):
            Handle.Cancel()
        set Subscription = false

    OnClicked(Message:widget_message):void =
        Print("clicked")

    OnEndSimulation<override>():void =
        Detach()
        (super:)OnEndSimulation()
```

### 3. Mass-produce debug panels with Verse UI
- Put the panel component on the same entity as the mesh to interact with, so you can operate continuously without it closing when pressed.
- Generate the list of items automatically from the components of child entities (no registration in an array is needed, and they can be added from MCP too).
- Make debug operations (for example, skipping a round) go through the same ending path as production (do not rewrite state directly).
- Remove them before publishing with a flag, or by deleting the whole entity.

### 4. A "referencer class" to choose a Widget with @editable
- `widget` cannot be `@editable`, so make a concrete class that only returns a Widget and override it with a subclass per WBP. Put `concrete_subtype(...)` in the @editable and instantiate it at runtime to take it out.

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/UI }

widget_referencer<public> := class<concrete>:
    Widget<public>:widget = canvas{}

# Override with a subclass per WBP (a canvas stands in here; in practice return a WBP such as W_PopupA{})
popup_a_referencer<public> := class<concrete>(widget_referencer):
    Widget<override>:widget = canvas{}

popup_component<public> := class<final_super>(component):
    @editable
    Popup<public>:concrete_subtype(widget_referencer) = widget_referencer

    # Call when showing (from OnBeginSimulation or an event handler)
    MakePopup<public>():widget = Popup{}.Widget
```
- Making `concrete_subtype(widget)` directly @editable also works for "choose a WBP in the editor".

### 5. Notes on parts that show images
- Verse UI's `texture_block` requires an image. Create it only when there is an icon.
- Do not hard-code textures such as those in `/Verse.org/Assets`; make them an `?texture` @editable. Images in internal folders cannot be referenced from Verse and the build does not pass.
- Unverified: the idea of temporarily creating an item's prefab without putting it into the world, then reading and displaying `icon_component` / `rarity_component` / `description_component`, was not checked for whether an entity outside the scene can be read.

### 6. Show Highlight yourself on custom buttons (cards and so on) (Partially verified (v43.00, live session only))
- A card made with `button` (`/UnrealEngine.com/Temporary/UI`, which lets you put anything such as an overlay in a `button_slot`) does not change its look when the mouse hovers or pad focus arrives, unlike `button_regular` and the like. You cannot tell which one is selected.
- Wait on `button.HighlightEvent()` / `UnhighlightEvent()` and change the frame color (lay one larger `color_block` behind and change its color) or the base's darkness. End the wait when the display disappears (put it in a `race` with the closed notice).
- Keep each card's size fixed (give the base `color_block` a `DefaultDesiredSize`). This lets you compute hit ranges later.
- `text_base` has `DefaultTextColor` / `DefaultTextSize`, which can be changed with `SetTextColor` / `SetTextSize`. Gather the look of headings and timers (color and size) in one place (a theme) and pass it in.
- `\n` line breaks work in `<localizes>` strings (a two-line HUD).

### 7. Connecting the Virtual Pointer (TouchMapping) to UI (Unverified: partly; v43.00)
- If you `AddInputMapping` a `TouchMapping`, `PointerSelect` (`input_action(vector3)`) arrives. The position arrives **only while pressed** (`BeginDetectEvent` -> `DetectionOngoingEvent` -> `EndDetectEvent`). The position while not pressed (hover) cannot be obtained.
- The value is in viewport coordinates, and there is no API to get the screen size. It can be converted to screen ratios from the difference between the direction of the ray from `Player.DeprojectViewportToWorld(position)` and the viewpoint's direction (in front of the `fort_character` viewpoint): split into forward, left and up axes, with `horizontal = 0.5 - 0.5 x (left component / forward component) / tan(horizontal FOV/2)` and `vertical = 0.5 - 0.5 x (up component / forward component) / tan(vertical FOV/2)` (at 16:9 the vertical tan is 9/16 of the horizontal).
- Once you know the screen ratio, you can compute which of the fixed-size cards was pressed (a "press-in" expression that sinks the pressed side or darkens its shadow). When it disagrees with the mouse highlight, prioritize the press-in only while pressed.
- Unverified: whether `PointerSelect` also arrives while a menu (`ui_input_mode.All`) is shown. Build it so buttons can be pressed as usual even if it does not arrive.

### 8. vector2 is a type of `/UnrealEngine.com/Temporary/UI`. Do not using both it and SpatialMath (Build-verified (v44.00))
- In v44.00, the real definition of `vector2` / `vector2i` moved to `/UnrealEngine.com/Temporary/UI`, and `vector2` in `/UnrealEngine.com/Temporary/SpatialMath` became an alias of it. A UI file can create a vector2 with only `using { /UnrealEngine.com/Temporary/UI }`.
- Functions and operators are defined in both modules, so **if one file uses both the UI module and Temporary/SpatialMath**, `Distance` `DistanceSquared` `DotProduct` `Lerp` `ReflectVector` `ToString` `ToVector2` / `ToVector2i` `IsAlmostEqual` `Equals`, `+` `-` `*` `/` and unary `-` taking vector2 / vector2i all give 3518 (two overloads match).
- What does not cause a problem: only creating with `vector2{X := ...}`, only reading `.X` / `.Y`, and the vector3 versions of the functions. Code that only builds anchors and Alignment, like `MakeSlot` above, passes as is.
- Fixes: (1) remove the `Temporary/SpatialMath` using from the UI file (move processing that needs vector3 math to another file), (2) qualify the call as in `(/UnrealEngine.com/Temporary/UI:)Distance(A, B)`.
- Even if a type check passes, confirm in the end with a UEFN BuildAll.
- `Temporary/SpatialMath` itself is announced as deprecated in the v44.00 release notes. Move 3D math to `/Verse.org/SpatialMath`. The v44.00 release notes announce that warnings start from 45.00.

```verse
# NG: using both UI and Temporary/SpatialMath and calling Lerp gives 3518 in a UEFN BuildAll (two overloads match)
using { /UnrealEngine.com/Temporary/UI }
using { /UnrealEngine.com/Temporary/SpatialMath }

HalfWayBad(A:vector2, B:vector2):vector2 =
    Lerp(A, B, 0.5)
```

```verse
using { /UnrealEngine.com/Temporary/UI }
# using { /UnrealEngine.com/Temporary/SpatialMath }   # do not use both in the same file

HalfWay(A:vector2, B:vector2):vector2 =
    (/UnrealEngine.com/Temporary/UI:)Lerp(A, B, 0.5)   # qualify if you must use both
```

### 9. Create widgets per player and keep them in a map (Unverified: public information from 2023)
- Reusing one `text_block` in everyone's UI left it only on the screen of the last player added; it disappeared from the earlier players. Recreating it into a single variable also means `SetText` only affects the last one created. **You will not notice with one player**, so test with two or more.
- Create the widget per player, store it in a map, and look it up when changing it. The same applies to widgets whose values change later, such as `slider_regular`. With two or more widgets per player, bundle them in one class and store that in the map.

(type-checked, v44.00)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

# Holds the per-player widgets
score_hud := class:
    var Labels<private>:[player]text_block = map{}

    Add(Player:player):void =
        Label := text_block{}
        if (PlayerUI := GetPlayerUI[Player], set Labels[Player] = Label):
            PlayerUI.AddWidget(Label)

    SetFor(Player:player, Text:message):void =
        if (Label := Labels[Player]):
            Label.SetText(Text)

    # Remove the row of a player who left
    Forget(Player:player):void =
        var Kept:[player]text_block = map{}
        for (Key->Value : Labels, Key <> Player, set Kept[Key] = Value) {}
        set Labels = Kept

# Where: one device in the level. Gives each player present at start their own label (late joiners omitted)
per_player_label_device<public> := class(creative_device):
    Hud<private>:score_hud = score_hud{}
    Ready<localizes>:message = "Ready"

    OnBegin<override>()<suspends>:void =
        LeaveSubscription := GetPlayspace().PlayerRemovedEvent().Subscribe(OnPlayerRemoved)
        defer:
            LeaveSubscription.Cancel()
        for (Player : GetPlayspace().GetPlayers()):
            Hud.Add(Player)
            Hud.SetFor(Player, Ready)
        Sleep(Inf)

    OnPlayerRemoved(Player:player):void =
        Hud.Forget(Player)
```

### 10. Small tricks (Unverified: public information from 2025)
- To move text up and down without a WBP animation, put an empty `color_block` and a `text_block` into a `stack_box` and change `SetDesiredSize` of the `color_block` about every 0.1 seconds. For motion that needs to be smooth, use a WBP animation ([UMGAnimationTrigger](UMGAnimationTrigger.md)).
- As of May 2025, texture parameters of a material passed to `material_block` did not show up on screen (not checked whether v44.00 fixes it). For a plain image use `texture_block`; to go through a material use a texture field of a WBP ([UMGVerseFieldBinding](UMGVerseFieldBinding.md), section 12).

### 11. Put wrapping text that changes with `SetText` in a `Fill` slot (Verified (v44.10))
- A `text_block` with `AutoWrap := true` wraps at **the width it received in the previous frame**. If `HorizontalAlignment` is `Left`, `Center` or `Right` (for example in a `stack_box_slot`), the width it receives is the text's desired width, so replacing it with longer text via `SetText` stays **bound to the width of the earlier short text**. Neither the panel width nor `WrapWidth` helps; the text is squeezed into a narrow strip and overflows downward.
- If there is an unbreakable word (a run of letters or digits) wider than the bound width, it expands only up to that word's width. With Japanese kana only, it stays at the short text's width.
- Setting it to an empty string (`""`) once releases the bound. Text that is long from the start is not bound either.
- Fix: set `HorizontalAlignment` of that slot to `Fill`. The width received is then always the frame width. `WrapWidth` still works when it is narrower.

```verse
# fragment: put lines whose text changes, such as descriptions or status, with Fill
stack_box_slot{Widget := StateText, HorizontalAlignment := horizontal_alignment.Fill}
```

### Differences by version
- Up to v43.12: the real definition of `vector2` / `vector2i` was in `/UnrealEngine.com/Temporary/SpatialMath`, and using both UI and SpatialMath did not make vector2 functions and operators ambiguous.

## Anti-patterns
- Lining up many parts in `canvas{Slots := array{...}}` and then struggling to swap them later.
- Calling Show repeatedly without holding a reference to the displayed UI, causing duplicate displays.
- Discarding the return value of Subscribe, so the handler keeps running after the Widget is removed.
- Not giving a custom button a Highlight look, so you cannot tell which one the mouse or pad has selected.
- Using both `/UnrealEngine.com/Temporary/UI` and `/UnrealEngine.com/Temporary/SpatialMath` in a UI file and writing vector2 math (3518 since v44.00).

## Related
- [UMGAuthoringViaMCP](UMGAuthoringViaMCP.md)
- [WidgetLayeringAndVisibility](WidgetLayeringAndVisibility.md)
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md)
