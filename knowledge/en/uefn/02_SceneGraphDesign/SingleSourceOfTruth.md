# One place for entry points, decisions and settings (duplication problems)

> Summary: Several entry points for the same decision, two systems defining the same thing, several components holding the same state under different conditions, or one field carrying two meanings all lead to "I fixed one side and nothing changed". Before fixing, trace every path, and put the decision in one function, the setting in one place and the number in one @editable.
> Applies to: UEFN v43.12 | Confidence: Partially verified (code reading, logs and MCP read-backs; runtime play was confirmed only in part)

## Problem / Background
- With several entry points, fixing one leaves the others on the old decision.
- With two systems for one setting, you may fix the side that is not actually used (the reverse mix-up also happens).
- When state or numbers live in separate places, they drift apart unnoticed.

## Solution

### 1. When the "can it be used" decision sits in several entry points, merge it into one function
- Example: only the decisions for opening a menu and keeping it open were relaxed to "allowed during an event", but the decision at the top of the button handler stayed as before. Every close/back action (Esc, the gamepad view button) goes through it, so during the event all close actions were dropped.
- Make the decision one function that every entry point calls with the same arguments. Even in a state where use is not allowed, let "close / back" through (do not create a UI that cannot be closed).
- Before fixing, grep every path that calls the handler. In one case only the key-input path was corrected, but the actual rapid-click UI called a different function directly, so the fix had no effect. Funnelling the entry into one function (for example click-based incrementing) makes it robust against added paths.

#### Example: gather the decision into one function

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Three entry points (open, press, close), but the decision lives in one place
menu_state_component := class<final_super>(component):
    @editable
    GoalPresses:int = 5

    var EventRunning:logic = false
    var IsOpen:logic = false
    var Presses:int = 0

    # The only place that decides whether it can be used
    CanUse()<decides><reads>:void =
        not EventRunning?

    # Example caller. In practice button or input handlers call these
    OnSimulate<override>()<suspends>:void =
        Open()
        Press()
        SetEventRunning(true)
        Press()   # not usable, so not counted
        Close()   # closing still works

    Open():void =
        if (CanUse[]):
            set IsOpen = true

    Press():void =
        if (IsOpen?, CanUse[]):
            set Presses += 1
            if (Presses = GoalPresses):
                Print("reached {GoalPresses}")

    # Let the close operation through even when unusable
    Close():void =
        set IsOpen = false

    SetEventRunning(Running:logic):void =
        set EventRunning = Running
```

Open and press both go through the same `CanUse`. When the condition changes, fixing this one place applies to every entry point. Only closing skips the check, and the goal count lives in a single `@editable`.

### 2. Keep ownership and unlock decisions in one place (Build-verified (v43.12), code reading)
- Example: if a product's "sold out", "purchase dialog", "purchase handling", "owned display" and "restore on join" all look at one decision function (such as your own `IsOwned`), adding an inclusion relation between products (owning A counts as owning B; bundle: owning every item means owning the bundle) in one place is reflected everywhere.
- Follow the relations, and make sure the traversal stops even if they form a cycle. The `Items:[]entity` of the component that expresses a relation can be written through MCP.
- Do not use a bundle of several offers when it is not decided what happens to someone who already owns some of the contents; sell it as a single bundle offer instead.

### 3. Do not let several components hold the same state under different conditions
- Example: several components each held "players who dropped out", and only one of them counted drop-outs between rounds, so in some situations a button did not appear. Consolidate the decision in one place.
- In a design that funnels notifications through one place, check for paths that change state directly. Changing a team directly bypasses your own assignment function, so the "team changing" event that function sends does not fire, and the step that saves the player's belongings before the move may not run.

### 4. When the same definition exists in two systems, first check which one is used
- Example: a list's ordering existed in two forms, an "array of classes" and "tabs as child entities". The lookup function used only the child entities when any existed and ignored the array. Fixing the array did not change the display, and later work that rewrote only the child entities was in fact on the unused side.
- In a design that keeps both for compatibility, write which side takes priority in a code comment. Make checking the level side (reading it through MCP) part of the procedure.
- A value's home can move without anyone noticing. For example, a size may move from a value in the definition asset to a multiplier in Verse. Find it by cross-checking from several directions: code, CSV, definition assets, prefabs and past records.
- When settings are generated by a tool and a change removes a column, make the tool stop with a guiding error if it reads old-format input (with the column). Run both old and new formats to confirm, and grep the explanations, samples and index for leftovers.

### 5. Do not embed numbers or target values in names, keys or text
- When a target value changes, if the only place holding the number is a single `@editable`, the change is made in one place. Reward and analytics-event rules fire on the event "achieved" and hold no numeric condition. Keep fixed numbers in text to a minimum, and write display text so the number is inserted.
- Do not put digits in analytics event names (write supplementary numbers in the description field). Fix names that have drifted from the real target (the count in the name differs from the real count).
- For anything whose target value may change, do not embed the number in names, keys or text.

### 6. Do not give one field two meanings
- Example: when an item's stack count was given the meaning "remaining frames", the prefab default (a large value) and the `Count` (a small number of items) across grant paths disagreed, and an item handed out a few at a time expired after a few frames.
- When you change a unit, grep every grant path for the item. Keep a value with a different meaning in a different field or a different component.

## Anti-patterns
- Relaxing or tightening the decision in only some of the entry points.
- Having two systems for a setting without writing which one takes priority.
- Embedding numbers in names or keys.
- Reusing one field for values in different units.

## Related
- [DataDrivenSettings](DataDrivenSettings.md)
- [EditableDesign](EditableDesign.md)
- [PlayerStateTags](PlayerStateTags.md)
