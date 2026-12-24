# grind_powerup_device

> Summary: A powerup that lets players slide on any surface, with visual and audio effects.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to let players slide where there are no rails, such as a downhill course or a game of tag where everyone slides across the floor.

## How to use it
Stepping on the start trigger lets the player slide, and stepping on the goal trigger takes the effect off.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

slide_course_device := class(creative_device):

    # Placed at the top of the slope
    @editable
    StartTrigger:trigger_device = trigger_device{}

    # Placed at the bottom of the slope
    @editable
    GoalTrigger:trigger_device = trigger_device{}

    @editable
    Grind:grind_powerup_device = grind_powerup_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        # Players who never reach the goal return to normal after 60 seconds
        Grind.SetDuration(60.0)
        set Subscriptions = array:
            StartTrigger.TriggeredEvent.Subscribe(OnStarted)
            GoalTrigger.TriggeredEvent.Subscribe(OnGoalReached)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnStarted(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            Grind.Pickup(Agent)

    OnGoalReached(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            Grind.Clear(Agent)
```

The effect lasts three seconds by default, so the example extends it to 60 at the start. The powerup also appears on the island, where players can pick it up by touching it. If only the trigger should give the effect, place the device out of reach.

This type has no functions of its own. `Pickup`, `Clear` and `SetDuration` are explained in the parent, [powerup_device](../powerup_device/README.md). `Clear` is available for projects uploaded with v41.20 or later.

## Declaration
```verse
# Used to let `agent`s slide on any surface with accompanying visual and audio effects.
grind_powerup_device<public> := class<concrete><final>(powerup_device):
```

## Related
- [powerup_device](../powerup_device/README.md)
