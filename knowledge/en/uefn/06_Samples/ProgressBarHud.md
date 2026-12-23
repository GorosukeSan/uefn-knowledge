# Show progress as a bar

> Summary: For showing how far along collecting or capturing is. A bar with a percentage appears at the bottom of the screen.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background
A progress bar should resize without being rebuilt, accept values from other code, and be cleaned up per player.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# One player's bar
progress_bar_view := class:
    Fill:color_block
    Label:text_block
    Root:canvas
    # The ratio on screen now; the same value is not rewritten
    var Shown:float = -1.0

# Shows a progress bar at the bottom of the screen
progress_bar_hud_component<public> := class<final_super>(component):

    # Demo behavior: the bar fills in this many seconds
    @editable
    FillSeconds<public>:float = 30.0

    BarWidth:float = 600.0
    BarHeight:float = 32.0
    ScreenMargin:float = 160.0
    TickSeconds:float = 0.1

    PercentText<localizes>(Percent:int):message = "{Percent}%"

    var Views:[player]progress_bar_view = map{}
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            set Subscriptions = array:
                Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)

    OnSimulate<override>()<suspends>:void =
        StartTime := GetSimulationElapsedTime()
        # Keep a minimum so it never divides by zero
        Duration := Max(FillSeconds, TickSeconds)
        loop:
            Ratio := (GetSimulationElapsedTime() - StartTime) / Duration
            if (Playspace := Entity.GetPlayspaceForEntity[]):
                for (Player : Playspace.GetPlayers()):
                    SetProgress(Player, Ratio)
            Sleep(TickSeconds)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        for (Player -> View : Views, PlayerUI := GetPlayerUI[Player]):
            PlayerUI.RemoveWidget(View.Root)
        set Views = map{}
        (super:)OnEndSimulation()

    OnPlayerRemoved(Player:player):void =
        var NewViews:[player]progress_bar_view = map{}
        for (Key -> Value : Views, Key <> Player):
            if (set NewViews[Key] = Value) {}
        set Views = NewViews

    # 0.0 is empty, 1.0 is full
    SetProgress<public>(Player:player, Ratio:float):void =
        if (not Views[Player]):
            AddView(Player)
        Clamped := Clamp(Ratio, 0.0, 1.0)
        if (View := Views[Player], Clamped <> View.Shown):
            set View.Shown = Clamped
            View.Fill.SetDesiredSize(vector2{X := BarWidth * Clamped, Y := BarHeight})
            # Add a little before rounding down, so float error does not turn 29% into 28%
            if (Percent := Floor[Clamped * 100.0 + 0.001]):
                View.Label.SetText(PercentText(Percent))

    AddView(Player:player):void =
        if (PlayerUI := GetPlayerUI[Player]):
            View := MakeView()
            PlayerUI.AddWidget(View.Root)
            if (set Views[Player] = View) {}

    MakeView():progress_bar_view =
        Fill := color_block:
            DefaultColor := NamedColors.Gold
            DefaultDesiredSize := vector2{X := 0.0, Y := BarHeight}
        Label := text_block:
            DefaultTextColor := NamedColors.White
            DefaultTextSize := 22.0
            DefaultShadowOffset := option{vector2{X := 2.0, Y := 2.0}}
            DefaultShadowOpacity := 1.0
        Root := canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := vector2{X := 0.5, Y := 1.0}, Maximum := vector2{X := 0.5, Y := 1.0}}
                    Alignment := vector2{X := 0.5, Y := 1.0}
                    Offsets := margin{Top := -ScreenMargin}
                    SizeToContent := true
                    Widget := overlay:
                        Slots := array:
                            overlay_slot:
                                Widget := color_block:
                                    DefaultColor := NamedColors.Black
                                    DefaultOpacity := 0.6
                                    DefaultDesiredSize := vector2{X := BarWidth, Y := BarHeight}
                            overlay_slot:
                                HorizontalAlignment := horizontal_alignment.Left
                                Widget := Fill
                            overlay_slot:
                                Widget := Label
        progress_bar_view{Fill := Fill, Label := Label, Root := Root}
```

### How it flows
1. The entry point is `SetProgress(Player, Ratio)`. A bar is created for a player who has none.
2. The value is clamped to 0.0-1.0, and the width and percentage are rewritten only when it differs.
3. `OnSimulate` calls this entry point as a demo that fills over time.
4. Leavers are removed from the map, and widgets are taken off the screen at the end.

"What is progressing" is kept apart from "how it is drawn". Collecting or capturing, turn it into a ratio and the same bar works. Delete the demo `OnSimulate` and the display part stays as it is.

### Explanation
#### Bundle one player's widgets and state in a class
```verse
# fragment
progress_bar_view := class:
    Fill:color_block
    Label:text_block
    Root:canvas
    # The ratio on screen now; the same value is not rewritten
    var Shown:float = -1.0
```
The widgets to rewrite, the widget to remove and the current value belong to the same player for the same time. Three maps would mean three removals. A class is a reference, so after taking it out of the map, `set View.Shown` changes it without writing it back ([class](../../verse-language/class.md)).

`-1.0` never equals a clamped value, so the first draw always happens.

#### Use two ifs for "create if missing" and "draw"
```verse
# fragment
        if (not Views[Player]):
            AddView(Player)
```
The first creates, and the following `if (View := Views[Player], ...)` draws new and existing players in the same way. An `else` would need a separate path for the value right after creation. If no UI was available and nothing was created, the next condition fails and nothing happens.

#### Merge the conditions for drawing
```verse
# fragment
        Clamped := Clamp(Ratio, 0.0, 1.0)
        if (View := Views[Player], Clamped <> View.Shown):
```
No bar and an unchanged value both mean doing nothing, so they sit together. Skipping equal values means calling it every tick does not add screen updates.

#### Keep the percentage text in an inner if
```verse
# fragment
            set View.Shown = Clamped
            View.Fill.SetDesiredSize(vector2{X := BarWidth * Clamped, Y := BarHeight})
```
`Floor[]` below can fail, so it needs an `if`. Folding it into the outer condition would push the `Shown` update and the width change behind it, and when the text could not be made the bar would stop too. The bar moves first; only the text is inside the inner condition.

`0.001` is added because a product like `0.29 * 100.0` can fall just short of 29 and be floored to 28. Flooring also means 99.9% does not read as 100% yet.

#### Never divide by zero when deriving a ratio from time
```verse
# fragment
        Duration := Max(FillSeconds, TickSeconds)
        loop:
            Ratio := (GetSimulationElapsedTime() - StartTime) / Duration
```
`FillSeconds` can be set to 0 in the editor. Float division by zero does not fail; it yields infinity or NaN that flows into later math, hence the lower bound. Values above 1.0 are handled by the `Clamp` in `SetProgress`, so the caller does not cut them.

#### Remove widgets for available UIs, then empty the map
```verse
# fragment
        for (Player -> View : Views, PlayerUI := GetPlayerUI[Player]):
            PlayerUI.RemoveWidget(View.Root)
```
Only `Root` is removed; `Fill` and `Label` are its children and leave the screen with it. Leavers are dropped from the map on `PlayerRemovedEvent`. Because everything is in one class, there is only one map to rebuild ([map](../../verse-language/map.md)).

### How to place it
1. Create an entity and add `progress_bar_hud_component`.
2. Set `FillSeconds`, the time the demo bar takes to fill.
3. To show your own progress, delete `OnSimulate` and call `SetProgress`.

### Variations
#### Show a collected count
```verse
# fragment: add to the class, remove OnSimulate, and call it on each pickup
    ShowCollected<public>(Player:player, Collected:int, Goal:int):void =
        if (Goal > 0):
            SetProgress(Player, (Collected * 1.0) / (Goal * 1.0))
```
Multiplying by `1.0` turns the integers into `float` before dividing.

#### Change color when full
```verse
# fragment: add below SetDesiredSize in SetProgress
            if (Clamped >= 1.0):
                View.Fill.SetColor(NamedColors.Green)
            else:
                View.Fill.SetColor(NamedColors.Gold)
```
A full bar stands out. The else branch restores the color for bars that can go down.

## Anti-patterns
The demo rewrites every 0.1 seconds until the bar is full. In your own code, call it when the value changes ([UI state synchronization](../03_UI_Presentation/UIStateSynchronization.md)).

A player's bar is created on the first `SetProgress` call for that player. If you delete `OnSimulate`, call it once with the current value for late joiners too, or they see no bar.

The bar width is a fixed pixel value. Check that it reads well on a mobile screen.

Verification: the sample and fragments are type-checked on v44.10. Behavior in UEFN is unverified.

## Related
- [UI state synchronization](../03_UI_Presentation/UIStateSynchronization.md)
- [Remaining time display](CountdownHud.md)
