# progress_based_mesh_device

> Summary: Switches meshes as progress goes up or down, for a filling tank or a building that goes up step by step.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to show progress by appearance rather than a number. Choose which mesh appears at which progress in the "Visuals" category of the Details panel.

## How to use it
Progress can move in two ways. To add a fixed amount, such as one material at a time, change `CurrentProgress` directly. To let it rise or fall over time, set the rates and switch `ProgressState`.

This example does the latter. A tank fills while someone is in the area and drains when nobody is. When it is full, a door opens.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

fill_tank_device := class(creative_device):

    @editable
    ChargeArea:volume_device = volume_device{}

    @editable
    Tank:progress_based_mesh_device = progress_based_mesh_device{}

    @editable
    Door:barrier_device = barrier_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        # Start empty, with nobody in the area
        set Tank.ProgressState = progress_device_state.Pause
        set Tank.CurrentProgress = 0.0
        set Tank.ProgressTarget = 100.0
        set Tank.ProgressRate = 10.0
        set Tank.RegressRate = 5.0
        set Subscriptions = array:
            ChargeArea.AgentEntersEvent.Subscribe(OnEntered)
            ChargeArea.AgentExitsEvent.Subscribe(OnExited)
        Tank.FillEvent.Await()
        # Keep it full
        CancelSubscriptions()
        set Tank.ProgressState = progress_device_state.Pause
        Door.Disable()

    OnEnd<override>():void =
        CancelSubscriptions()

    CancelSubscriptions():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnEntered(Agent:agent):void =
        set Tank.ProgressState = progress_device_state.Progress

    OnExited(Agent:agent):void =
        if (ChargeArea.GetAgentsInVolume().Length = 0):
            set Tank.ProgressState = progress_device_state.Regress
```

The rates are per second. With a target of 100 and a `ProgressRate` of 10, it takes 10 seconds to fill. `FillEvent` arrives at the target and `EmptyEvent` at 0, so there is no need to keep checking `CurrentProgress`.

The exit handler checks `GetAgentsInVolume` because others may still be inside when one person leaves. The exit event may not arrive when a player leaves the island or is teleported, and then the tank keeps filling with nobody there. To be sure it stops, check `GetAgentsInVolume` every half second or so instead of relying on the events.

## Behavior and notes
- `CurrentProgress` is clamped between 0 and `ProgressTarget`. Lowering the target below the current value lowers the current value too.
- `ProgressChangeEvent` arrives on every change. For an effect only when a stage changes, use `ProgressThresholdCrossEvent`, which arrives when the mesh switches.
- You can also make liquid appear to rise in a single mesh. If the material has a parameter called `FillAmount`, progress is passed to it as 0 to 1 ([classic device notes](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)).

## Declaration
```verse
# This device is used to associate changes in progression with a mesh transition. As the device's progression changes, it will transition between a set of defined meshes.
# The ThresholdMesh field can be found under the 'Visuals' category on an instance of a progress_based_mesh_device in Unreal Editor Fortnite.
progress_based_mesh_device<public> := class<concrete><final>(creative_device_base):
    # This value maps to the 'ProgressTarget' user option.
    #  The target Progress goal of this value.
    #  Setting this value will clamp it between 0 and 100.
    #  If 'ProgressTarget' is set to a value lower than 'CurrentProgress', 'CurrentProgress' will be clamped to 'ProgressTarget', and fire any threshold related events.
    var ProgressTarget<public>:float = external {}

    # The current progress this device has made towards its ProgressTarget.
    #  This value will be clamped between 0 and Progress Target.
    #  Modifying this value will cause changes Mesh Changes corresponding to your defined ThresholdMeshes.
    var CurrentProgress<public>:float = external {}

    # The current state of this device.
    var ProgressState<public>:progress_device_state = external {}

    # This value maps to the 'ProgressRate' user option.
    #  When this device is in the Progress state, 'CurrentProgress' will be increased by this value per second until it reaches the 'ProgressTarget'.
    #  Utilizing this value is not required, as 'CurrentProgress' can also be modified directly.
    var ProgressRate<public>:float = external {}

    # This value maps to the 'RegressRate' user option.
    #  When this device is in the Regress state, 'CurrentProgress' will be decreased by this value per second until it reaches the 0.
    #  Utilizing this value is not required, as 'CurrentProgress' can also be modified directly.
    var RegressRate<public>:float = external {}

    # This event is fired whenever 'CurrentProgress' reaches the 'ProgressTarget'.
    FillEvent<public>:listenable(tuple()) = external {}

    # This event is fired whenever 'CurrentProgress' reaches 0.
    EmptyEvent<public>:listenable(tuple()) = external {}

    # This event is fired whenever 'CurrentProgress' value gets changed, whether through direct modification, or as a result of the Progress or Regress state.
    ProgressChangeEvent<public>:listenable(float) = external {}

    # # This event fires whenever this device changes meshes as a result of 'CurrentProgress' value causing a new Threshold to be met.
    #  The ThresholdMeshe field can be found under the 'Visuals' category on an instance of a progress_based_mesh_device in Unreal Editor Fortnite.
    ProgressThresholdCrossEvent<public>:listenable(float) = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ProgressTarget` | `float` | The target value (0-100). |
| `CurrentProgress` | `float` | The current progress. Changing it switches the mesh to match. |
| `ProgressState` | `progress_device_state` | Whether it is progressing, regressing or paused. |
| `ProgressRate` | `float` | How much it gains per second in the `Progress` state. |
| `RegressRate` | `float` | How much it loses per second in the `Regress` state. |
| `FillEvent` | `listenable(tuple())` | Arrives whenever progress reaches the target. |
| `EmptyEvent` | `listenable(tuple())` | Arrives whenever progress reaches 0. |
| `ProgressChangeEvent` | `listenable(float)` | Arrives whenever progress changes. |
| `ProgressThresholdCrossEvent` | `listenable(float)` | Arrives whenever a threshold is crossed and the mesh switches. |
