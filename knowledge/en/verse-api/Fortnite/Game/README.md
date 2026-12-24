# Game (GetFortRoundManager)

> Summary: Gets the `fort_round_manager`, which tells you when rounds start and end, from an entity.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Game`

## When to use it
Use it in a component that should hand things out when a round starts or clean up when it ends. A component's `OnSimulate` is not a round signal, so register round logic with the manager returned by `GetFortRoundManager[]`.

If the island has a `round_settings_device`, its events do the same job. Choose this function when you want to do it in code without placing a device.

## When it fails
It fails when the entity is not in the scene. In v44.00 it succeeded for the entity from `GetSimulationEntity[]` and failed for an entity that had only been created. In a component you can call it directly on your own `Entity`. A `creative_device` is not an entity, so get the topmost entity with `GetSimulationEntity[]` first.

```verse
# Inside a creative_device
if (Manager := GetSimulationEntity[].GetFortRoundManager[]):
    Print("Round {Manager.RoundNumber}")
```

## How to use it
This component shows the round number each time a round starts and counts the elapsed time.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Game }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

round_clock_component<public> := class<final_super>(component):
    var Subscriptions:[]cancelable = array{}

    OnSimulate<override>()<suspends>:void =
        if (Manager := Entity.GetFortRoundManager[]):
            set Subscriptions = array:
                Manager.SubscribeRoundStarted(OnRoundStarted)
                Manager.SubscribeRoundEnded(OnRoundEnded)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnRoundStarted()<suspends>:void =
        if (Manager := Entity.GetFortRoundManager[]):
            Print("Round started: {Manager.RoundNumber}")
        var ElapsedSeconds:int = 0
        # This loop stops when the round ends
        loop:
            Sleep(1.0)
            set ElapsedSeconds += 1
            Print("Elapsed: {ElapsedSeconds}")

    OnRoundEnded():void =
        Print("Round ended")
```

If a round is already running, `SubscribeRoundStarted` calls your function as soon as you register it. A slightly late registration does not miss the first round, and you do not need to check whether it has started.

The function you pass is `<suspends>`, so it can wait. Whatever is still running is canceled when the round ends, which is why the `loop` above does not live on into the next round.

`RoundNumber` is 0 before the first round and goes up by 1 at each start. It already has the new value when your function is called.

## Declaration
```verse
# Returns the round manager from the simulation entity.
(InEntity:entity).GetFortRoundManager<public>()<transacts><decides>:fort_round_manager = external {}
```

## Related
- [fort_round_manager](../fort_round_manager/README.md)
- [Playspaces (GetPlayspaceForEntity)](../Playspaces/README.md)
- [Joining and rounds](../../../uefn/04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)
