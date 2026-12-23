# capture_area_device

> Summary: Used to create a zone that can trigger effects once players enter it. Can be set up to be capturable by a team, to provide a score while held, or to require a specific item as a drop-off.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to create a zone that can trigger effects once players enter it. Can be set up to be capturable by a team, to provide a score while held, or to require a specific item as a drop-off.
capture_area_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` enters this device area.
    # Sends the `agent` that entered this device area.
    AgentEntersEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` exits this device area.
    # Sends the `agent` that exited this device area.
    AgentExitsEvent<public>:listenable(agent) = external {}

    # Signaled when the first `agent` enters this device area.
    # Sends the `agent` that entered this device area.
    FirstAgentEntersEvent<public>:listenable(agent) = external {}

    # Signaled when the last `agent` exits this device area.
    # Sends the `agent` that exited this device area.
    LastAgentExitsEvent<public>:listenable(agent) = external {}

    # Signaled when this device is contested.
    # Sends the `agent` that is contesting this device.
    AreaIsContestedEvent<public>:listenable(agent) = external {}

    # Signaled when this device is scored.
    # Sends the `agent` that scored this device.
    AreaIsScoredEvent<public>:listenable(agent) = external {}

    # Signaled when this device control change starts.
    # Sends the `agent` that is triggering this device control change.
    ControlChangeStartsEvent<public>:listenable(agent) = external {}

    # Signaled when this device control changes.
    # Sends the `agent` that triggered this device control change.
    ControlChangeEvent<public>:listenable(agent) = external {}

    # Signaled when this device enters the neutralized state.
    # Sends the `agent` that was responsible for neutralizing the area (the player in the area at the time of neutralization, prioritized by the one who has been in the area the longest), if one exists.
    NeutralizeEvent<public>:listenable(?agent) = external {}

    # Signaled when an item is consumed by this device.
    # Sends the `agent` that provided the item to this device.
    ItemIsConsumedEvent<public>:listenable(agent) = external {}

    # Signaled when an item is delivered to this device.
    # Sends the `agent` that delivered the item to this device.
    ItemIsDeliveredEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Toggles between `Enable` and `Disable`.
    ToggleEnabled<public>():void = external {}

    # Allows this device to be captured.
    AllowCapture<public>():void = external {}

    # Disallows this device from being captured.
    DisallowCapture<public>():void = external {}

    # Toggles between `AllowCapture` and `DisallowCapture`.
    ToggleCaptureAllowed<public>():void = external {}

    # Resets control of this device for all teams.
    (/Fortnite.com/Devices/capture_area_device:)Reset<public>():void = external {}

    # Gives control of this device to the capturing `agent`'s team.
    GiveControl<public>(Agent:agent):void = external {}

    # Clears control of this device for all teams.
    Neutralize<public>():void = external {}

    # The current capture progress of the capture area.
    # As a team captures the area, the value will increase from 0.0 to 1.0, with 1.0 representing a fully captured area.
    # If the device supports neutralization or decay, the value will drop back towards 0.0 as it returns to neutral.
    # If the device is disabled, the capture progress is set to 0.0.
    var<private> CaptureProgress<public>:float = external {}

    # Activates the objective pulse for this device.
    ActivateObjectivePulse<public>():void = external {}

    # Deactivates the objective pulse for this device.
    DeactivateObjectivePulse<public>():void = external {}

    # Sets the *Capture Height* (in meters) of the capture area.
    SetHeight<public>(Height:float):void = external {}

    # Returns the *Capture Height* (in meters) of the capture area.
    GetHeight<public>()<reads>:float = external {}

    # Sets the *Capture Radius* (in meters) of the capture area.
    SetRadius<public>(Radius:float):void = external {}

    # Returns the *Capture Radius* (in meters) of the capture area.
    GetRadius<public>()<reads>:float = external {}

    # Returns an array of agents that are currently occupying the Capture Area.
    GetAgentsInVolume<public>()<reads>:[]agent = external {}

    # Is true when `Agent` is in the Capture Area.
    IsInArea<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AgentEntersEvent` | `AgentEntersEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` enters this device area. Sends the `agent` that entered this device area. |
| `AgentExitsEvent` | `AgentExitsEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` exits this device area. Sends the `agent` that exited this device area. |
| `FirstAgentEntersEvent` | `FirstAgentEntersEvent<public>:listenable(agent) = external {}` | Signaled when the first `agent` enters this device area. Sends the `agent` that entered this device area. |
| `LastAgentExitsEvent` | `LastAgentExitsEvent<public>:listenable(agent) = external {}` | Signaled when the last `agent` exits this device area. Sends the `agent` that exited this device area. |
| `AreaIsContestedEvent` | `AreaIsContestedEvent<public>:listenable(agent) = external {}` | Signaled when this device is contested. Sends the `agent` that is contesting this device. |
| `AreaIsScoredEvent` | `AreaIsScoredEvent<public>:listenable(agent) = external {}` | Signaled when this device is scored. Sends the `agent` that scored this device. |
| `ControlChangeStartsEvent` | `ControlChangeStartsEvent<public>:listenable(agent) = external {}` | Signaled when this device control change starts. Sends the `agent` that is triggering this device control change. |
| `ControlChangeEvent` | `ControlChangeEvent<public>:listenable(agent) = external {}` | Signaled when this device control changes. Sends the `agent` that triggered this device control change. |
| `NeutralizeEvent` | `NeutralizeEvent<public>:listenable(?agent) = external {}` | Signaled when this device enters the neutralized state. Sends the `agent` that was responsible for neutralizing the area (the player in the area at the time of |
| `ItemIsConsumedEvent` | `ItemIsConsumedEvent<public>:listenable(agent) = external {}` | Signaled when an item is consumed by this device. Sends the `agent` that provided the item to this device. |
| `ItemIsDeliveredEvent` | `ItemIsDeliveredEvent<public>:listenable(agent) = external {}` | Signaled when an item is delivered to this device. Sends the `agent` that delivered the item to this device. |
| `CaptureProgress` | `var<private> CaptureProgress<public>:float = external {}` | The current capture progress of the capture area. As a team captures the area, the value will increase from 0.0 to 1.0, with 1.0 representing a fully captured a |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [ToggleEnabled](ToggleEnabled.md) | Toggles between `Enable` and `Disable`. |
| [AllowCapture](AllowCapture.md) | Allows this device to be captured. |
| [DisallowCapture](DisallowCapture.md) | Disallows this device from being captured. |
| [ToggleCaptureAllowed](ToggleCaptureAllowed.md) | Toggles between `AllowCapture` and `DisallowCapture`. |
| [Reset](Reset.md) | Resets control of this device for all teams. |
| [GiveControl](GiveControl.md) | Gives control of this device to the capturing `agent`'s team. |
| [Neutralize](Neutralize.md) | Clears control of this device for all teams. |
| [ActivateObjectivePulse](ActivateObjectivePulse.md) | Activates the objective pulse for this device. |
| [DeactivateObjectivePulse](DeactivateObjectivePulse.md) | Deactivates the objective pulse for this device. |
| [SetHeight](SetHeight.md) | Sets the *Capture Height* (in meters) of the capture area. |
| [GetHeight](GetHeight.md) | Returns the *Capture Height* (in meters) of the capture area. |
| [SetRadius](SetRadius.md) | Sets the *Capture Radius* (in meters) of the capture area. |
| [GetRadius](GetRadius.md) | Returns the *Capture Radius* (in meters) of the capture area. |
| [GetAgentsInVolume](GetAgentsInVolume.md) | Returns an array of agents that are currently occupying the Capture Area. |
| [IsInArea](IsInArea.md) | Is true when `Agent` is in the Capture Area. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Radius, height, and number of agents inside, as placed` → `radius=0.250000 height=0.250000 agentsInVolume=0`
<!-- CHK:BEGIN -->
