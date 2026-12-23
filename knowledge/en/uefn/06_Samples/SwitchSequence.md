# A door that opens when switches are pressed in order

> Summary: A sample for puzzles such as "press red, blue, green and the door opens".
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background

You want an ordered-switch puzzle without wiring every switch to the door.

## Solution

### Sample
(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

# Event that tells the parent a switch was pressed
switch_pressed_event<public> := class(scene_event):
    Number<public>:int

# Put this on each switch entity
sequence_switch_component<public> := class<final_super>(component):
    # Press order, starting at 1
    @editable
    Number<public>:int = 1

    var Subscription:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Button := Entity.GetComponent[interactable_component]):
            set Subscription = option{Button.SucceededEvent.Subscribe(OnPressed)}

    OnEndSimulation<override>():void =
        if (S := Subscription?):
            S.Cancel()
        set Subscription = false
        (super:)OnEndSimulation()

    OnPressed(Agent:agent):void =
        Entity.SendUp(switch_pressed_event{Number := Number})

# Put this on the door entity
sequence_door_component<public> := class<final_super>(component):
    Open<public>():void =
        for (Mesh : Entity.GetComponents(), Door := mesh_component[Mesh]):
            set Door.Visible = false
            set Door.Collidable = false
            set Door.Queryable = false

# Put this on the parent of the switches and the door
switch_sequence_component<public> := class<final_super>(component):
    # How many switches the answer has
    @editable
    SwitchCount<public>:int = 3

    # The number we expect next
    var Expected:int = 1
    var Solved:logic = false

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Pressed := switch_pressed_event[SceneEvent]):
            Press(Pressed.Number)
            return true
        false

    Press(Number:int):void =
        if (not Solved?):
            if (Number = Expected):
                set Expected += 1
            else if (Number = 1):
                set Expected = 2
            else:
                set Expected = 1
            Print("progress: {Expected - 1} / {SwitchCount}")
            if (Expected > SwitchCount):
                set Solved = true
                OpenDoors()

    OpenDoors():void =
        for (Child : Entity.GetEntities(), Door := Child.GetComponent[sequence_door_component]):
            Door.Open()
```


### How it flows
1. A pressed switch puts its number in a `switch_pressed_event` and sends it to the parent.
2. The parent compares the number with the one it expects and updates the progress.
3. When the progress passes the number of switches, it opens the child doors.

A switch only sends a number, a door only opens, and only the parent remembers the order. Switches and doors do not know each other, so adding either one changes nothing in the others.

### Explanation
#### Notify upward instead of calling the parent
```verse
# fragment
        Entity.SendUp(switch_pressed_event{Number := Number})
```
`SendUp` travels from your entity to its ancestors only. The switch does not need to know the parent's class, so the parent can be replaced. In return, siblings and other branches get nothing, and no error appears. Placing switches under the parent is a precondition of this code ([reach of SendUp](../02_SceneGraphDesign/SceneEventRouting.md)).

#### Take only your own event, and stop it there
```verse
# fragment
    OnReceive<override>(SceneEvent:scene_event):logic =
        if (Pressed := switch_pressed_event[SceneEvent]):
            Press(Pressed.Number)
            return true
        false
```
`OnReceive` gets every kind of `scene_event`, so `switch_pressed_event[SceneEvent]` checks the type. For another type the cast fails and execution reaches the final `false`. Returning `true` consumes the event and it goes no higher, so a puzzle nested inside another does not feed the outer sequence ([OnReceive](../../verse-api/Verse/component/OnReceive.md)).

#### Count a wrong number 1 as the first step
```verse
# fragment
            if (Number = Expected):
                set Expected += 1
            else if (Number = 1):
                set Expected = 2
            else:
                set Expected = 1
```
Only one of the three can happen, so they are chained with `else if`. The value compared is the variable `Expected`, not a constant, so it is `if` rather than `case`. The first two give the same result in either order, but with "is it correct" first, the middle branch means exactly "pressed 1 by mistake".

Without the middle branch, a player who presses 1 again midway would have to press 1 once more.

#### Check for completion once, outside the branches
```verse
# fragment
            if (Expected > SwitchCount):
                set Solved = true
                OpenDoors()
```
Whichever branch changed the progress, the check is in this one place. Completion does not depend on which branch ran, so it is a separate `if` after the chain. Inside a branch, every new way of advancing would need the check written again.

The outer `if (not Solved?):` ignores all input once solved. Without it, later presses would reset `Expected`, and running the sequence again would call `OpenDoors` again.

#### Keep one progress on the parent
```verse
# fragment
    # The number we expect next
    var Expected:int = 1
    var Solved:logic = false
```
`OnPressed` receives an `agent`, but only the number goes up. There is one progress for everyone, so players can split the work. For a per-player puzzle, carry the presser in the event and keep an `Expected` for each player in the parent.

#### Open doors with a `for` that filters by type
```verse
# fragment
        for (Child : Entity.GetEntities(), Door := Child.GetComponent[sequence_door_component]):
            Door.Open()
```
A child that is not a door (a switch) fails the condition, the body is skipped and the loop moves on. There is nothing to do for those, so the test is in the condition rather than an `if` in the body. Any number of doors works unchanged. `GetEntities` returns direct children only, so a door placed as a grandchild will not open.

#### Hold the subscription as an option and cancel it
```verse
# fragment
            set Subscription = option{Button.SucceededEvent.Subscribe(OnPressed)}
```
Nothing is subscribed without an `interactable_component`, hence `?cancelable`. Discarding the value of `Subscribe` can leave the subscription alive after the component ends ([subscription lifetime](../01_VerseLanguage/SubscriptionLifecycle.md)).

### How to place it
1. Create a parent entity, add `switch_sequence_component`, and set `SwitchCount`.
2. Create switch entities as children with a mesh, `basic_interactable_component` and `sequence_switch_component`.
3. Give each a unique `Number` starting at 1.
4. Create a door entity as a child with its mesh and `sequence_door_component`.

### Variations

#### Count the switches automatically

```verse
# fragment
OnBeginSimulation<override>():void =
    (super:)OnBeginSimulation()
    var Count:int = 0
    for (Child : Entity.GetEntities(), Child.GetComponent[sequence_switch_component]):
        set Count += 1
    set SwitchCount = Count
```

Avoids a mismatch between the number and the level. Add `var` to the `SwitchCount` declaration.

#### Require the next press within a time limit

```verse
# fragment
# Go back to the start if nothing advances in time
ResetSeconds:float = 5.0
var Generation:int = 0

ResetLater(Ticket:int)<suspends>:void =
    Sleep(ResetSeconds)
    if (Ticket = Generation, not Solved?):
        set Expected = 1

Advance():void =
    set Generation += 1
    spawn{ResetLater(Generation)}
```

Call `Advance()` in both places in `Press` that move `Expected` forward: when the number matches, and when a wrong press was number 1. With only the first, the old timer survives a re-press of number 1 and resets the progress too early. If nothing follows within 5 seconds, the progress resets. The generation number ignores older timers.

## Anti-patterns

Keep the parent **above** the switches in the hierarchy. `SendUp` travels to ancestors only.

The door turns off `Visible`, `Collidable` and `Queryable`. On v44.10, `Collidable = false` alone still blocks players ([VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md)).

Duplicate or missing numbers make the puzzle unsolvable.

Checked: the sample and the variation fragments (merged into the sample) pass the type check on v44.10. Not verified: behavior in UEFN.

## Related
- [interactable_component](../../verse-api/Verse/interactable_component/README.md)
- [SceneEventRouting](../02_SceneGraphDesign/SceneEventRouting.md)
- [SubscriptionLifecycle](../01_VerseLanguage/SubscriptionLifecycle.md)
- [PressurePlates](PressurePlates.md)
- [KeyAndDoor](KeyAndDoor.md)
