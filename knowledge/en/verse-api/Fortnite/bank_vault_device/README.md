# bank_vault_device

> Summary: A vault door that opens once its glowing weakpoints have been destroyed one after another. You can start, pause and tune it from code.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for the climax of a heist, or for holding out against enemies while the door opens. If you just need a door that opens, hiding a barrier or a prop is simpler.

## How to use it
As placed, players need thermite to start the sequence at the door. Here a lever starts it instead, and the vault resets if it is not opened in time.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

vault_heist_device := class(creative_device):

    @editable
    Lever:button_device = button_device{}

    @editable
    Vault:bank_vault_device = bank_vault_device{}

    @editable
    RewardGranter:item_granter_device = item_granter_device{}

    @editable
    LimitSeconds:float = 180.0

    OnBegin<override>()<suspends>:void =
        # Let weapons damage the weakpoints
        set Vault.WeakpointTakesExternalDamage = true
        loop:
            # Events may have no agent when started from code, so keep this one
            Starter := Lever.InteractedWithEvent.Await()
            # Starting from code needs no thermite
            Vault.StartSequence()
            IsOpened := race:
                block:
                    Vault.OpenEvent.Await()
                    true
                block:
                    Sleep(LimitSeconds)
                    false
            if (IsOpened?):
                RewardGranter.GrantItem(Starter)
                break
            Vault.Reset()
            Vault.Enable()
```

`StartSequence` brings out the weakpoints one at a time. `ActivateWeakpointEvent` arrives when one starts to glow and `WeakpointVulnerableEvent` when it can be damaged. Shots between the two do nothing.

Weakpoints also lose `WeakpointDamagePerSecond` on their own. The defaults in v44.00 were five weakpoints with 750 health each, losing 25 per second. At a steady 25, one weakpoint takes about 36 seconds including *Initial Weakpoint Delay* (6 seconds by default, between glowing and becoming vulnerable), so all five take about three minutes. However, while *Weakpoint Passive Damage Per Second* in the Details panel is at its default, *Don't Override*, the rate grows over time. Tune `LimitSeconds` by trying it out.

Weapons also reduce a weakpoint while `WeakpointTakesExternalDamage` is `true`. This is on by default in the Details panel, so set it to `false` for a door that only opens with time. A negative `WeakpointDamagePerSecond` heals the weakpoint, which gives you a door that only opens under constant fire.

### Pausing and helping
`PauseSequence` stops while keeping the progress, and calling `StartSequence` again continues from there. `DestroyActiveWeakpoint` skips one weakpoint and `ForceOpen` opens the door at once.

Functions about weakpoints only work while one is active. `GetActiveWeakpointIndex` and `GetActiveWeakpointHealth` fail before the start and right after a weakpoint is destroyed. If you show the health on the HUD, decide whether to keep the last value or hide it when they fail.

## Behavior and notes
- The `?agent` in the events can be empty when you started the sequence from code. If you need someone to reward, remember who started it in your own variable.
- `StartSequence` does nothing while the device is disabled (v44.00).
- `Reset` stops the sequence and restores the weakpoints. The digest says it deactivates the device, but in v44.00 `IsEnabled` still succeeded afterwards. If you call `Enable` right after it, as the example does, the next `StartSequence` works either way. Calling `Reset` on a disabled device does not enable it.
- `SetActiveWeakpointHealth` stops at the maximum, and `0.0` destroys the weakpoint.

## Declaration
```verse
# A vault door that requires a start of a sequence to damage a number of weakpoints to open.
bank_vault_device<public> := class<concrete><final>(creative_device_base, bank_vault_interface):
    # Enable the device.
    Enable<override>():void = external {}

    # Disable the device. Pauses vault sequence.
    Disable<override>():void = external {}

    # Succeeds if the device is enabled, fails if it's disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}

    # Triggers when the vault sequence is started by a player or event.
    #  * Sends the `agent` that triggered this event, if applicable.
    StartSequenceEvent<override>:listenable(?agent) = external {}

    # Triggers when the vault is opened either by the destruction of its weakpoints or by an event.
    #  * Sends the last `agent` that damaged a weakpoint or the `agent` that started the sequence if no external damage was done or none if the sequence was triggered by a function.
    OpenEvent<override>:listenable(?agent) = external {}

    # Triggers when a weakpoint is activated. The weakpoint will begin to glow, but does not become vulnerable until a subsequent `WeakpointVulnerableEvent`.
    #  * Sends the `agent` that activated the vault or none if the sequence was triggered by a function, and the `int` index of the weakpoint from 0-4, in order of activation.
    ActivateWeakpointEvent<override>:listenable(tuple(?agent, int)) = external {}

    # Triggers when a weakpoint becomes vulnerable.
    #  * Sends the `agent` that activated the vault or none if the sequence was triggered by a function, and the `int` index of the weakpoint from 0-4, in order of activation.
    WeakpointVulnerableEvent<override>:listenable(tuple(?agent, int)) = external {}

    # Triggers when a weakpoint is destroyed.
    #  * Sends the last `agent` that damaged the weakpoint or the `agent` that started the sequence if no external damage was done or none if the sequence was triggered by a function, and the `int` index of the weakpoint from 0-4, in order of activation.
    DestroyWeakpointEvent<override>:listenable(tuple(?agent, int)) = external {}

    # Destroys the remaining weakpoints and opens the vault door. Requires the device to be enabled.
    ForceOpen<override>():void = external {}

    # Begin the sequence of events to open the vault door without thermite, or unpauses the sequence if it was paused. Requires the device to be enabled. Weakpoints can only be damaged while the vault sequence is active.
    StartSequence<override>():void = external {}

    # Disable the weakpoint vulnerability and freeze the progress of each one. Weakpoints can only be damaged while the vault sequence is active.
    PauseSequence<override>():void = external {}

    # Restores vault to default state, deactivates the device, and heals all weakpoints to max health. Requires the device to be enabled.
    (/Fortnite.com/Devices/bank_vault_interface:)Reset<override>():void = external {}

    # Whether the vault sequence is currently active and not paused.
    IsSequenceActive<override>()<transacts><decides>:void = external {}

    # Whether the player needs thermite when interacting with the door to start the vault opening sequence.
    var RequireThermite<override>:logic = external {}

    # Damage dealt to the active weakpoint each second. Negative numbers heal the weakpoint. Weakpoints can only be damaged while the vault sequence is active.
    var WeakpointDamagePerSecond<override>:float = external {}

    # Whether the weakpoint takes damage from weapons and items while vault sequence is active.
    var WeakpointTakesExternalDamage<override>:logic = external {}

    # Destroy the active weakpoint. Requires the device to be enabled. Must have active weakpoint.
    DestroyActiveWeakpoint<override>():void = external {}

    # Restores the active weakpoint to full health. Requires the device to be enabled. Must have active weakpoint.
    RestoreActiveWeakpoint<override>():void = external {}

    # Gets the active weakpoint's index starting at `0`, regardless of device's enabled state. Returns false if there is no active weakpoint, such as when the sequence is not active or directly after a weakpoint is destroyed.
    GetActiveWeakpointIndex<override>()<transacts><decides>:int = external {}

    # Gets the total number of weakpoints.
    GetWeakpointCount<override>():int = external {}

    # Get active weakpoint's health. If there is no active weakpoint, returns false.
    GetActiveWeakpointHealth<override>()<transacts><decides>:float = external {}

    # Set active weakpoint's health. Setting it to `0.0` will destroy the weakpoint. Clamps to maximum of WeakpointMaxHealth.
    SetActiveWeakpointHealth<override>(NewHealth:float):void = external {}

    # The max health of this device's weakpoints.
    var MaxWeakpointHealth<override>:float = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `StartSequenceEvent` | `listenable(?agent)` | Triggers when the vault sequence is started by a player or event. Sends the `agent` that triggered it, if any. |
| `OpenEvent` | `listenable(?agent)` | Triggers when the vault is opened. Sends the last `agent` that damaged a weakpoint, or the one who started the sequence, or none if it was started by a function. |
| `ActivateWeakpointEvent` | `listenable(tuple(?agent, int))` | Triggers when a weakpoint starts to glow. It is not vulnerable yet. Sends the starting `agent`, if any, and the index from 0 to 4 in order of activation. |
| `WeakpointVulnerableEvent` | `listenable(tuple(?agent, int))` | Triggers when a weakpoint becomes vulnerable. Sends the starting `agent`, if any, and the index. |
| `DestroyWeakpointEvent` | `listenable(tuple(?agent, int))` | Triggers when a weakpoint is destroyed. Sends the last `agent` that damaged it, or the starter, or none, and the index. |
| `RequireThermite` | `var logic` | Whether the player needs thermite to start the sequence at the door. `true` as placed (v44.00). |
| `WeakpointDamagePerSecond` | `var float` | Damage dealt to the active weakpoint each second. Negative numbers heal it. |
| `WeakpointTakesExternalDamage` | `var logic` | Whether the weakpoint takes damage from weapons and items while the sequence is active. |
| `MaxWeakpointHealth` | `var float` | The max health of this device's weakpoints. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the device. |
| `Disable` | Disables the device and pauses the vault sequence. |
| `IsEnabled` | Succeeds if the device is enabled, fails if it's disabled. |
| `ForceOpen` | Destroys the remaining weakpoints and opens the vault door. Requires the device to be enabled. |
| `StartSequence` | Begins the sequence without thermite, or resumes it if it was paused. Requires the device to be enabled. |
| `PauseSequence` | Pauses the sequence, keeping the progress of each weakpoint. |
| `Reset` | Restores the vault to its default state and heals all weakpoints. Requires the device to be enabled. |
| `IsSequenceActive` | Succeeds while the vault sequence is active and not paused. |
| `DestroyActiveWeakpoint` | Destroys the active weakpoint. Requires the device to be enabled. |
| `RestoreActiveWeakpoint` | Restores the active weakpoint to full health. Requires the device to be enabled. |
| `GetActiveWeakpointIndex` | Returns the active weakpoint's index, starting at `0`. Fails if there is no active weakpoint. |
| `GetWeakpointCount` | Gets the total number of weakpoints. |
| `GetActiveWeakpointHealth` | Returns the active weakpoint's health. Fails if there is no active weakpoint. |
| `SetActiveWeakpointHealth` | Sets the active weakpoint's health, up to the maximum. `0.0` destroys it. |

## Related
- [vehicle_spawner_armored_transport_device](../vehicle_spawner_armored_transport_device/README.md)
