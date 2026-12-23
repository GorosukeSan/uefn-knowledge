# Reuse placed props instead of creating new ones

> Summary: For things that appear again and again, such as falling rocks or targets, without repeatedly creating and destroying them.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background
Creating a new object every time makes leftovers pile up. A pool shows one of the placed props, hides it later, and never exceeds the number you placed.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Reuses placed props by showing and putting them away
prop_pool_device := class(creative_device):

    @editable
    SpawnButton:button_device = button_device{}

    # Props to reuse. Their number is the limit shown at once
    @editable
    Props:[]creative_prop = array{}

    # Marks where to bring them out
    @editable
    SpawnMarker:creative_prop = creative_prop{}

    @editable
    LifetimeSeconds:float = 5.0

    # Tells props that are out to stop waiting when the game ends
    EndedEvent:event() = event(){}

    var FreeIndexes:[]int = array{}
    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        # Clear what a previous run may have left
        set FreeIndexes = array{}
        for (Index -> Prop : Props, Prop.IsValid[]):
            Prop.Hide()
            set FreeIndexes += array{Index}
        set Subscriptions = array{SpawnButton.InteractedWithEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        EndedEvent.Signal()

    OnPressed(Agent:agent):void =
        if:
            Index := FreeIndexes[0]
            Prop := Props[Index]
            Rest := FreeIndexes.RemoveElement[0]
        then:
            # Take the first one out before using it
            set FreeIndexes = Rest
            spawn:
                Use(Index, Prop)
        else:
            Print("Nothing free")

    Use(Index:int, Prop:creative_prop)<suspends>:void =
        if:
            SpawnMarker.IsValid[]
            Marker := SpawnMarker.GetTransform()
            # Pass only position and rotation, so the marker's scale is not copied
            Prop.TeleportTo[Marker.Translation, Marker.Rotation]
        then:
            Prop.Show()
            # Clear the motion from the last use (does nothing without physics)
            Prop.SetLinearVelocity(vector3{})
            Prop.SetAngularVelocity(vector3{})
            race:
                Sleep(LifetimeSeconds)
                EndedEvent.Await()
        # Return it even if it could not be brought out, unless it was destroyed
        if (Prop.IsValid[]):
            Prop.Hide()
            set FreeIndexes += array{Index}
```

### How it flows
1. At the start all props are hidden and the numbers of the free ones are listed in `FreeIndexes`.
2. On a button press the first number is taken off the list and `Use` is spawned.
3. `Use` moves the prop to the marker, shows it and waits.
4. It hides the prop and appends the number to the list again.

Only `FreeIndexes` decides what is free, with one place that takes and one that returns. Nothing has to inspect a prop's position or visibility to find a spare one.

### Explanation
#### Lend out numbers, not props
```verse
# fragment
    var FreeIndexes:[]int = array{}
```
The list holds positions in `Props`. Only the list of free numbers grows and shrinks; `Props` stays as it was set in the editor. `Use` receives the number too, so returning a prop needs no search for which one it was.

#### Never list a broken prop
```verse
# fragment
        for (Index -> Prop : Props, Prop.IsValid[]):
            Prop.Hide()
            set FreeIndexes += array{Index}
```
With `IsValid[]` in the condition, an invalid prop runs none of the body and the loop moves on. There is nothing to do for it, so there is no `if` inside the body. `Index` is still the position in the original array, so skipping does not shift the numbers ([for](../../verse-language/for.md)).

#### Use it only after it is off the list
```verse
# fragment
        if:
            Index := FreeIndexes[0]
            Prop := Props[Index]
            Rest := FreeIndexes.RemoveElement[0]
        then:
```
An empty list fails at `FreeIndexes[0]` and goes to "no free prop". All three expressions are handled the same way when they fail, so they share one condition.

`RemoveElement` does not change the original array; it returns a new one. The order that matters is `set FreeIndexes = Rest` first, then `spawn`. Wait while the number is still listed and the next press uses the same prop.

#### Detach the waiting part with spawn
`OnPressed` is an event handler and is not `<suspends>`, so `Use`, which sleeps, runs as a spawned task. Each press gets its own, so several props can be out without waiting on each other ([spawn](../../verse-language/spawn.md)).

A spawned task does not stop with its caller. That is why `Sleep` races against `EndedEvent`: the `Signal` in `OnEnd` cuts the wait short.

#### Return the number even if the move failed
```verse
# fragment
        # Return it even if it could not be brought out, unless it was destroyed
        if (Prop.IsValid[]):
            Prop.Hide()
            set FreeIndexes += array{Index}
```
`TeleportTo` can fail, so it sits in the `if:` condition with the marker check, and the prop is shown only when it moved. Returning the number is outside that `if`. Inside it, a prop that failed to move would never come back and the pool would shrink.

`IsValid[]` is checked again because a prop can be destroyed while you wait. Returning a destroyed one would create presses where nothing appears.

#### Borrow only position and rotation from the marker
The transform from `GetTransform` includes scale. Passing it whole would resize the prop to the marker's size, hence `TeleportTo[Marker.Translation, Marker.Rotation]`.

### How to place it
1. Place this device and a button.
2. Place as many props as you need and add all of them to Props.
3. Place a marker prop where they should appear and assign it to SpawnMarker.
4. Set how long they stay with LifetimeSeconds.

### Variations
#### Always show one, even when none is free
```verse
# fragment: when none is free, reuse the oldest. Keep a rotating index instead of FreeIndexes
    var NextIndex:int = 0

    OnPressed(Agent:agent):void =
        if:
            Prop := Props[NextIndex]
            SpawnMarker.IsValid[]
            Marker := SpawnMarker.GetTransform()
            Prop.TeleportTo[Marker.Translation, Marker.Rotation]
        then:
            Prop.Show()
        if (Next := Mod[NextIndex + 1, Props.Length]):
            set NextIndex = Next
```
The index rotates, so the oldest one moves over. Good for decorations such as marks or footprints.

#### Bring them out automatically
```verse
# fragment: bring one out at a fixed interval. Add to the end of OnBegin
        loop:
            Sleep(1.0)
            if (Index := FreeIndexes[0], Prop := Props[Index], Rest := FreeIndexes.RemoveElement[0]):
                set FreeIndexes = Rest
                spawn:
                    Use(Index, Prop)
```
Uses time instead of the button. A tick with no free prop does nothing.

## Anti-patterns
- Assuming [Hide](../../verse-api/Fortnite/creative_prop/Hide.md) resets everything: it hides the prop and disables collision. The sample sets the velocity and spin to 0 each time, but this has not been checked on an island with physics enabled. If you change a prop's material or other state, restore it yourself when you bring it out.
- Adding the same prop to Props twice.
- Using this to add Scene Graph entities at runtime; that is done differently. See [Creating entities at runtime](../02_SceneGraphDesign/RuntimeEntityConstruction.md).

Verification: the sample is type-checked on v44.10. Behavior in UEFN and the fragments are unverified.

## Related
- [creative_prop](../../verse-api/Fortnite/creative_prop/README.md)
- [Creating entities at runtime](../02_SceneGraphDesign/RuntimeEntityConstruction.md)
