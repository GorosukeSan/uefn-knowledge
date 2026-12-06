# Playing UMG animations from Verse (View Binding Condition)

> Summary: How to play a WBP animation (cut-in, press feedback, cards entering and leaving) from Verse. There is no API to play by name (as of v43.12), so catch a change of a Verse field's value with a View Binding Condition. Also collects why a Condition does not fire (an Equal condition, writing right after AddWidget, bCompile, a hidden widget).
> Applies to: UEFN v43.12 | Confidence: Partially verified (marked per item)

## Problem / Background
- Verse's widget API covers little more than Visibility / Enabled / getting the parent, and **there is no API to play a UMG animation by name** (as of v43.12).
- There were several cases where a Condition was created but did not play.

## Solution

### 1. An int field + a View Binding Condition (More Than 0)
- Create an int Verse field in the WBP (for example `PlayInTrigger`), and in View Bindings use +Add Condition with "More Than 0" -> Queue Play Animation.
- With a match condition such as `Equal 0`, the value goes 1, 2, 3... and it is never satisfied.
- To play repeatedly on the same Widget, write 1 and 2 alternately, or create a new Widget each time and go 0 -> 1.

```verse
# fragment
ShowCutIn(PlayerUI:player_ui)<suspends>:void =
    W := W_CutIn{}
    PlayerUI.AddWidget(W, player_ui_slot{ZOrder := 1000, InputMode := ui_input_mode.None})
    defer:
        PlayerUI.RemoveWidget(W)
    Sleep(0.1)                 # a change right after adding is treated as the initial value and the Condition does not fire
    set W.PlayInTrigger = 1
    Sleep(CutInSeconds)
```
- Context: `PlayerUI` comes from `GetPlayerUI[Player]`, `CutInSeconds` is an `@editable` `float`, and the caller does `spawn{ShowCutIn(PlayerUI)}` (`W_CutIn` is a type derived from a WBP so it cannot be type-checked and stays a fragment).

#### Playing only the first time / playing repeatedly
- Only the first time (0 -> 1): as in `ShowCutIn` above, create the Widget each time and take `PlayInTrigger` from 0 to 1. A "More Than 0" Condition is enough.
- Repeatedly (the same Widget): alternate the value 1 and 2, and let the Condition play on each of "=1" and "=2" (6).

```verse
# fragment: repeated play. Flip is a `var Flip:int = 1` held by the caller, W is the WBP being shown
PlayAgain():void =
    set Flip = if (Flip = 1) then 2 else 1
    set W.PlayInTrigger = Flip
```

### 2. Wait before changing a value right after adding the Widget
- Changing a value right after `AddWidget` is treated as the initial value, and the Condition may not fire. Write **after waiting 0.1 seconds**. Unverified: 0.1 seconds is a rule of thumb (insurance against it not catching right after).

### 3. Check the Condition's bCompile
- There is a case where a newly created Condition had `bCompile = false` (shown in the editor only and not compiled at runtime) and did not play. When it does not play, look here first.

### 4. End state and cleanup
- A UMG animation leaves its end value in place. Initialize a reused slot with a "reset animation" before using it.
- Build a disappearing animation so that it **ends in an invisible state**, and remove the Widget after it finishes (prevents a flicker at the moment of removal).
- As of v43.12, reordering child widgets is not possible from Verse. To close up a list, copy the contents (field values) over and close up.

### 5. In a hidden (Collapsed) widget the reset animation may not take effect and the value may not return (Unverified: the cause is not settled)
- In a flow of "clear effect -> the slot empties (Collapsed) -> the next card enters the same slot", the next card stayed at opacity 0 and became invisible. The reset was reserved through a Condition animation. Why it did not occur on PC is unknown.
- Directions for countermeasures (all unverified): reserve after it is shown, leave the slot as an empty display instead of Collapsed, or do the reset with a value binding (RenderOpacity and so on) instead of an animation.

### 6. Condition pitfalls: `UserWidget.PlaySound` cannot be used; for overlapping animations add Stop and alternate the cue 1 / 2 (Partially verified (v43.10, live session only))
- Even if it can be created through MCP, making `UserWidget.PlaySound` the target of a Condition fails compilation with "could not generate the condition" (the wording in a Japanese-language editor, translated). Play sound effects with an Audio Player.
- Overlapping animations (the next card is swapped in during a 1.5-second clear effect and transparency remains): add `QueueStopAnimation` to the Condition of the same cue, set `bRestoreState` to false, and unify to "stop -> the reset animation writes the initial look". Make the play cue alternate 1 / 2 instead of +1, and let the Condition catch "=1" and "=2" (the point in 1 of this page that "Equal does not hold" applies when the value keeps increasing; with alternation, a match condition is fine).
- On the Verse side, swap with a margin of effect length + 0.1 seconds, and send the swap cue once per slot, gathered at the next frame. An int change right after adding a Condition may not be caught, so raise it after waiting 0.1 seconds.
- For moving pad focus with a Condition, see 7 in [GamepadFocusNavigation](GamepadFocusNavigation.md).

## Anti-patterns
- Making the Condition "Equal 1" and keep incrementing a counter.
- Writing the trigger value in the same frame as AddWidget.
- Calling RemoveWidget mid-animation so the look is cut off.

## Related
- [UMGVerseFieldBinding](UMGVerseFieldBinding.md)
- [GamepadFocusNavigation](GamepadFocusNavigation.md)
- [UMGHitTestAndLayout](UMGHitTestAndLayout.md)
