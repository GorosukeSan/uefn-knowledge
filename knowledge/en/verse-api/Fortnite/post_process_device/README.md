# post_process_device

> Summary: Fades visual effects such as color changes and blur in and out, for each player separately.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to turn the screen green in a poison swamp, or black and white for a player about to be eliminated. A post process volume placed in the level affects cameras inside it, while this device affects the players you choose in code, wherever they are.

The effect, its strength and the blend time are set in the Details panel. Verse cannot change those values.

## How to use it
Players see the effect only while they are in the swamp.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

poison_swamp_device := class(creative_device):

    @editable
    Swamp:volume_device = volume_device{}

    @editable
    PoisonScreen:post_process_device = post_process_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            Swamp.AgentEntersEvent.Subscribe(OnEntered)
            Swamp.AgentExitsEvent.Subscribe(OnExited)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnEntered(Agent:agent):void =
        PoisonScreen.BlendIn(Agent)

    OnExited(Agent:agent):void =
        PoisonScreen.BlendOut(Agent)
```

With the settings as placed, `BlendIn` does not change the screen. Set these options in the Details panel.

| Option | Default | In this example |
| --- | --- | --- |
| *Post Process Effect* | None | The effect you want |
| *Starting Strength* | 1.0 | 0, so that nothing shows before the player enters the swamp |
| *Blend In Strength* | 0.0 | 1.0, the strength `BlendIn` moves to |
| *Blend In Duration* and *Blend Out Duration* | 0.0 | 0.5 or so. At 0 the change is instant |

`BlendIn` moves gradually to the set strength and `BlendOut` to 0. `Reset` stops a blend in progress and returns to the starting strength. Use it where you want to go straight back, such as on a scene change.

To give everyone the same effect, use `BlendInForAll` and `BlendOutForAll`.

### Waiting for the blend to finish
`BlendingInCompleteEvent` arrives when `BlendIn(Agent)` has finished, so you can do things in order, such as teleporting once the screen is black.

However, `BlendInForAll` and `BlendOutForAll` sent no completion event even after three seconds (v44.00, default settings). Code that waits for the event after them may never continue. `Sleep` for a fixed time, or call `BlendIn(Agent)` for each player.

## Behavior and notes
- `Enable` and `Disable` also affect one player if you pass an agent, and everyone if you do not.
- The completion events send a `?agent`. Unwrap it with `?` and check that it is the player you are waiting for.

## Declaration
```verse
# Used to apply Post Process Effects to players through the creative device rather than a Post Process Volume.
post_process_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a blend in event has finished. Sends the `agent` that used this device.
    BlendingInCompleteEvent<public>:listenable(?agent) = external {}

    # Signaled when a blend out event has finished. Sends the `agent` that used this device.
    BlendingOutCompleteEvent<public>:listenable(?agent) = external {}

    # Enables this device only for the instigating `Agent`.
    Enable<public>(Agent:agent):void = external {}

    # Enables this device for all players.
    Enable<public>():void = external {}

    # Disables this device only for the instigating `Agent`.
    Disable<public>(Agent:agent):void = external {}

    # Disables this device for all players.
    Disable<public>():void = external {}

    # Starts blending in the post process effect to the set strength only for the instigating `Agent`.
    BlendIn<public>(Agent:agent):void = external {}

    # Starts blending in the post process effect to the set strength for all players.
    BlendInForAll<public>():void = external {}

    # Starts blending out the post process effect to 0 strength only for the instigating `Agent`.
    BlendOut<public>(Agent:agent):void = external {}

    # Starts blending out the post process effect to 0 strength for all players.
    BlendOutForAll<public>():void = external {}

    # Resets to the starting strength, ending any ongoing blending only for the instigating `Agent`.
    (/Fortnite.com/Devices/post_process_device:)Reset<public>(Agent:agent):void = external {}

    # Resets to the starting strength, ending any ongoing blending for all players.
    ResetForAll<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `BlendingInCompleteEvent` | `listenable(?agent)` | Signaled when a blend in has finished. Sends the `agent` that used this device, if any. |
| `BlendingOutCompleteEvent` | `listenable(?agent)` | Signaled when a blend out has finished. Sends the `agent` that used this device, if any. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device for all players, or only for `Agent` if you pass one. |
| `Disable` | Disables this device for all players, or only for `Agent` if you pass one. |
| `BlendIn` | Starts blending in the effect to the set strength for `Agent`. |
| `BlendInForAll` | Starts blending in the effect to the set strength for all players. |
| `BlendOut` | Starts blending out the effect to 0 strength for `Agent`. |
| `BlendOutForAll` | Starts blending out the effect to 0 strength for all players. |
| `Reset` | Resets to the starting strength for `Agent`, ending any ongoing blend. |
| `ResetForAll` | Resets to the starting strength for all players, ending any ongoing blend. |

## Related
- [Post process and screen effects](../../../uefn/03_UI_Presentation/PostProcessAndScreenEffects.md)
