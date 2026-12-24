# gameplay_controls_device

> Summary: The common parent of devices that change how players control their character.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
You cannot create this type directly (`<epic_internal>`). For `@editable`, use `gameplay_controls_third_person_device` or `gameplay_controls_side_scroller_device`.

## How to use it
This example switches the controls only while someone is in a side-scrolling section.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

side_scroll_section_device := class(creative_device):

    @editable
    SectionArea:volume_device = volume_device{}

    @editable
    SideControls:gameplay_controls_side_scroller_device = gameplay_controls_side_scroller_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            SectionArea.AgentEntersEvent.Subscribe(OnEntered)
            SectionArea.AgentExitsEvent.Subscribe(OnExited)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnEntered(Agent:agent):void =
        SideControls.AddTo(Agent)

    OnExited(Agent:agent):void =
        SideControls.RemoveFrom(Agent)
```

As placed, everyone has the side-scrolling controls from the start, because *Add to Players on Start* is on by default. Turn it off to limit them to the section.

Controls are stacked for each player. The one you put on top with `AddTo` becomes active, and `RemoveFrom` returns to the one below it. You do not have to remember the previous controls.

## Behavior and notes
- If two systems share one device, a `RemoveFrom` by one also removes it for the other. No function tells you how many times it was added, so give one place the job of adding and removing it ([one owner for a shared device](../../../uefn/02_SceneGraphDesign/SharedResourceRefCountOwner.md)).
- `RemoveFromAll` affects everyone. Do not call it in code that handles one person.

## Declaration
```verse
# Used to update the gameplay controls scheme based on current control mode.
gameplay_controls_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Adds the gameplay control to the `Player`'s gameplay controls stack and pushes it to be the active control.
    AddTo<public>(Agent:agent):void = external {}

    # Adds the gameplay control to all `Agent`s gameplay controls stack and pushes it to be the active control.
    AddToAll<public>():void = external {}

    # Removes the gameplay control from the `Agent`'s gameplay controls stack and pops from being the active control replacing it with the next one in the stack.
    RemoveFrom<public>(Agent:agent):void = external {}

    # Removes the gameplay control from all `Agent`s gameplay controls stack and pops from being the active control replacing it with the next one in the stack.
    RemoveFromAll<public>():void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |
| `AddTo` | Adds the controls to the person and makes them active. |
| `AddToAll` | Adds the controls to everyone and makes them active. |
| `RemoveFrom` | Removes the controls from the person and returns to the previous ones. |
| `RemoveFromAll` | Removes the controls from everyone and returns each to the previous ones. |
