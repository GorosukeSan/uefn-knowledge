# component.OnReceive

> Summary: Receives a `scene_event` sent with `SendDown` or `SendUp`. Many kinds arrive here, so check the type before acting.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# An announcement for everyone
power_cut_event<public> := class(scene_event){}

# A request that one free elevator should take
call_elevator_event<public> := class(scene_event):
    TargetFloor<public>:int = 1

elevator_component<public> := class<final_super>(component):
    var IsBusy<private>:logic = false
    MoveRequested<private>:event(int) = event(int){}

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (power_cut_event[SceneEvent]):
            Print("elevator: stopped by a power cut")
            false
        else if (Call := call_elevator_event[SceneEvent], not IsBusy?):
            set IsBusy = true
            MoveRequested.Signal(Call.TargetFloor)
            true
        else:
            false

    OnSimulate<override>()<suspends>:void =
        loop:
            TargetFloor := MoveRequested.Await()
            Print("elevator: going to {TargetFloor}")
            Sleep(3.0)
            set IsBusy = false
```

The first event is an announcement for everyone, so the sample returns `false`. The second is a request that one recipient should take, so it returns `true`. The sender learns from the return value whether anyone took it.

## Behavior and notes
`true` stops the event from going on to the next entity. Other components on the same entity still receive it (v43.00). If only one should act, put the receivers on separate entities or guard against duplicates in the receiver.

Returning `true` without checking the type also stops events that have nothing to do with you. When in doubt, return `false`.

It is not `<suspends>`, so you cannot wait here. For longer work, `Signal()` an `event` of your own and handle it in `OnSimulate`.

A component that is not in the scene does not receive anything.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Respond to a scene event. Return true to consume the event and halt propagation to the next entity.
OnReceive<native_callable><protected>(SceneEvent:scene_event):logic = external {}
```

## Related
- [Consumption rules](../../../uefn/02_SceneGraphDesign/SceneEventConsumption.md)
- [Entity.SendDown](../entity/SendDown.md)
