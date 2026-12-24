# player_reference_device

> Summary: Remembers one player and shows their hologram and a stat such as their elimination count.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to put one player in the spotlight: the current leader in the plaza, or whoever is king right now. Which stat to follow is set in the Details panel.

If you only need to remember a player, a variable such as `var King:?agent = false` is enough. This device is for showing them.

## How to use it
Pressing the throne button displays that player, and a sound plays every time their stat changes.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

king_display_device := class(creative_device):

    @editable
    ThroneButton:button_device = button_device{}

    @editable
    KingDisplay:player_reference_device = player_reference_device{}

    @editable
    StatSound:audio_player_device = audio_player_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            ThroneButton.InteractedWithEvent.Subscribe(OnThronePressed)
            KingDisplay.TrackedStatChangedEvent.Subscribe(OnStatChanged)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnThronePressed(Agent:agent):void =
        # Skip if this player is already the king
        if (not KingDisplay.IsReferenced[Agent]):
            KingDisplay.Register(Agent)

    OnStatChanged(King:agent):void =
        StatSound.Play()
```

Choose the stat to follow in *Stat to Track* in the Details panel. The default is *None*, so `TrackedStatChangedEvent` never arrives until you pick one, such as eliminations or score.

`Register` replaces the previous player. To see who is shown, use `GetAgent`, or `IsReferenced` to check for a certain player. `Clear` goes back to showing nobody.

`GetStatValue` returns the stat as an `int`. To react to changes, subscribe to `TrackedStatChangedEvent` instead of reading it repeatedly. The event only sends the player, so read the value with `GetStatValue` when it arrives.

## Behavior and notes
- Every registration sends `AgentUpdatedEvent`. If someone was already registered, `AgentReplacedEvent` is sent too, even when it is the same player again (v44.00). To count how often the king changes, filter out the same player with `IsReferenced` first.
- The digest describes `Activate` as "Ends the round/game". When it was called in v44.00 the game went on and only `ActivatedEvent` arrived. To end a round, use [end_game_device](../end_game_device/README.md).
- `ActivatedEvent` is only sent while the device is enabled and has a player registered (v44.00).
- Calling `Register` while the device was disabled sent neither `AgentUpdatedEvent` nor `AgentUpdateFailsEvent` (v44.00). Call `Enable` before registering, and check with `IsReferenced` that it worked.

## Declaration
```verse
# Used to relay `agent` statistics to other devices and `agent`s. Can transmit statistics such as elimination count, eliminated count, or scores when certain conditions are met. Can also project a hologram of the `agent` and display text that can be altered in various positions and curvatures.
player_reference_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device is activated.
    # Sends the `agent` stored in the device.
    ActivatedEvent<public>:listenable(agent) = external {}

    # Signaled when a stat tracked by this device is updated.
    # Sends the `agent` stored in the device.
    TrackedStatChangedEvent<public>:listenable(agent) = external {}

    # Signaled when the `agent` tracked by this device is updated.
    # Sends the new `agent` stored in the device.
    AgentUpdatedEvent<public>:listenable(agent) = external {}

    # Signaled when the `agent` tracked by this fails to be updated.
    # Sends the `agent` that attempted to be stored in this device.
    AgentUpdateFailsEvent<public>:listenable(agent) = external {}

    # Signaled when the `agent` tracked by this device is replaced.
    # Sends the new `agent` stored in the device.
    AgentReplacedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Ends the round/game.
    Activate<public>():void = external {}

    # Registers `Agent` as the `agent` being tracked by this device.
    Register<public>(Agent:agent):void = external {}

    # Clears the state of this device.
    Clear<public>():void = external {}

    # Is true when `Agent` is the player being referenced by the device.
    IsReferenced<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns the `agent` currently referenced by the device.
    GetAgent<public>():?agent = external {}

    # Returns the stat value that this device is currently tracking
    GetStatValue<public>():int = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ActivatedEvent` | `listenable(agent)` | Signaled when this device is activated. Sends the `agent` stored in the device. |
| `TrackedStatChangedEvent` | `listenable(agent)` | Signaled when a stat tracked by this device is updated. Sends the `agent` stored in the device. |
| `AgentUpdatedEvent` | `listenable(agent)` | Signaled when the `agent` tracked by this device is updated. Sends the new `agent`. |
| `AgentUpdateFailsEvent` | `listenable(agent)` | Signaled when the tracked `agent` fails to be updated. Sends the `agent` that could not be stored. |
| `AgentReplacedEvent` | `listenable(agent)` | Signaled when the tracked `agent` is replaced. Sends the new `agent`. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `Activate` | Activates the device. The digest describes it as "Ends the round/game". |
| `Register` | Registers `Agent` as the `agent` being tracked by this device. |
| `Clear` | Clears the state of this device. |
| `IsReferenced` | Succeeds if `Agent` is the player being referenced by the device. |
| `GetAgent` | Returns the `agent` currently referenced by the device, or `false`. |
| `GetStatValue` | Returns the stat value that this device is currently tracking. |
