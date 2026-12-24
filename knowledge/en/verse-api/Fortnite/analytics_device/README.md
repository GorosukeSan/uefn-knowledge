# analytics_device

> Summary: Records moments such as "got this far" or "used this" for analytics.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to learn later how people play your published island: where they stop, or which weapons they use. It does not affect score or progress. For the numbers of the whole island, see [Creator Portal analytics](../../../uefn/04_Gameplay_Platform/CreatorPortalAnalyticsAndCommunities.md).

## How to use it
This example records each person who clears stage 1, once per person.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

stage_clear_report_device := class(creative_device):

    @editable
    GoalTrigger:trigger_device = trigger_device{}

    @editable
    StageClearAnalytics:analytics_device = analytics_device{}

    var HasReported:[agent]logic = map{}

    OnBegin<override>()<suspends>:void =
        loop:
            MaybeAgent := GoalTrigger.TriggeredEvent.Await()
            if:
                Agent := MaybeAgent?
                not HasReported[Agent]
                set HasReported[Agent] = true
            then:
                StageClearAnalytics.Submit(Agent)
```

`Submit` takes only the person. To record "stage 2" or "beat the boss" as well, place a separate device for each kind of moment and give each its own *Event Name*. Creator Portal shows the numbers under that name.

It is limited to once per person because repeated goals by the same player would hide how many people got there. If you want to know how often something happens, submit every time.

## Declaration
```verse
# Used to track `agent` events used to generate analytics.
analytics_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Submits an event for `Agent`.
    Submit<public>(Agent:agent):void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |
| `Submit` | Submits an event for the person. |
