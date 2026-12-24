# bank_vault_interface

> Summary: Lets the same code handle a placed vault and the vault on an armored transport: start and pause it, destroy weakpoints, and learn when it opens.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Two kinds of vault have this type.

| Vault | How to get it |
| --- | --- |
| A placed vault door | Pass the [bank_vault_device](../bank_vault_device/README.md) itself |
| The back of an armored transport | `Vault` on [vehicle_spawner_armored_transport_device](../vehicle_spawner_armored_transport_device/README.md) |

If you only use one of them, you never need to name this type. Use it for a parameter or a field when a function or class should accept either vault. It is marked `<epic_internal>`, so you cannot implement it to make a new kind of vault.

## How to use it
This example counts every vault on the island, placed or on a truck, and removes the barrier at the exit once all of them are open.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Watches one vault
vault_watcher := class:
    Owner:all_vaults_device
    Vault:bank_vault_interface
    var HasOpened:logic = false

    Watch():cancelable =
        Vault.OpenEvent.Subscribe(OnOpened)

    OnOpened(MaybeAgent:?agent):void =
        if (not HasOpened?):
            set HasOpened = true
            Owner.OnVaultOpened()

all_vaults_device := class(creative_device):

    @editable
    Doors:[]bank_vault_device = array{}

    @editable
    Trucks:[]vehicle_spawner_armored_transport_device = array{}

    @editable
    ExitBarrier:barrier_device = barrier_device{}

    var RemainingCount:int = 0
    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        var Vaults:[]bank_vault_interface = Doors
        for (Truck : Trucks):
            set Vaults += array{Truck.Vault}
        set RemainingCount = Vaults.Length
        for (Vault : Vaults):
            Watcher := vault_watcher{Owner := Self, Vault := Vault}
            set Subscriptions += array{Watcher.Watch()}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnVaultOpened():void =
        set RemainingCount -= 1
        if (RemainingCount = 0):
            ExitBarrier.Disable()
```

Once both arrays are gathered into a `[]bank_vault_interface`, the rest of the code does not care which kind each vault is. `HasOpened` makes a vault count once even if it is closed with `Reset` and opened again.

How the weakpoints appear in order, how long they take and how to start over on a timeout are covered on [bank_vault_device](../bank_vault_device/README.md).

## Behavior and notes
These results come from driving a vault with five weakpoints through this type in a v44.00 session.

- After `PauseSequence`, `IsSequenceActive` fails but the weakpoint's index and health can still be read. Whether `GetActiveWeakpointIndex` succeeds tells "paused" apart from "not started".
- Opening with `ForceOpen` sent only `OpenEvent`. No `DestroyWeakpointEvent` arrived for the remaining weakpoints, so a score based on destroyed weakpoints will not include them.
- After `ForceOpen`, `GetActiveWeakpointIndex` still returned the last weakpoint and its health was `0.0`. Use `OpenEvent` to learn that the vault opened, not the index or the health.
- After `Reset`, neither the index nor the health could be read, just as before the start.

Call `StartSequence`, `ForceOpen`, `Reset` and the functions that destroy or restore a weakpoint while the vault is enabled.

## Declaration
```verse
bank_vault_interface<public> := interface<epic_internal>(enableable):
    # Triggers when the vault sequence is started by a player or event.
    #  * Sends the `agent` that triggered this event, if applicable.
    StartSequenceEvent<public>:listenable(?agent)

    # Triggers when the vault is opened either by the destruction of its weakpoints or by an event.
    #  * Sends the last `agent` that damaged a weakpoint or the `agent` that started the sequence if no external damage was done or none if the sequence was triggered by a function.
    OpenEvent<public>:listenable(?agent)

    # Triggers when a weakpoint is activated. The weakpoint will begin to glow, but does not become vulnerable until a subsequent `WeakpointVulnerableEvent`.
    #  * Sends the `agent` that activated the vault or none if the sequence was triggered by a function, and the `int` index of the weakpoint from 0-4, in order of activation.
    ActivateWeakpointEvent<public>:listenable(tuple(?agent, int))

    # Triggers when a weakpoint becomes vulnerable.
    #  * Sends the `agent` that activated the vault or none if the sequence was triggered by a function, and the `int` index of the weakpoint from 0-4, in order of activation.
    WeakpointVulnerableEvent<public>:listenable(tuple(?agent, int))

    # Triggers when a weakpoint is destroyed.
    #  * Sends the last `agent` that damaged the weakpoint or the `agent` that started the sequence if no external damage was done or none if the sequence was triggered by a function, and the `int` index of the weakpoint from 0-4, in order of activation.
    DestroyWeakpointEvent<public>:listenable(tuple(?agent, int))

    # Destroys the remaining weakpoints and opens the vault door. Requires the device to be enabled.
    ForceOpen<public>():void

    # Begin the sequence of events to open the vault door without thermite, or unpauses the sequence if it was paused. Requires the device to be enabled. Weakpoints can only be damaged while the vault sequence is active.
    StartSequence<public>():void

    # Disable the weakpoint vulnerability and freeze the progress of each one. Weakpoints can only be damaged while the vault sequence is active.
    PauseSequence<public>():void

    # Restores vault to default state, deactivates the device, and heals all weakpoints to max health. Requires the device to be enabled.
    (/Fortnite.com/Devices/bank_vault_interface:)Reset<public>():void

    # Whether the vault sequence is currently active and not paused.
    IsSequenceActive<public>()<transacts><decides>:void

    # Whether the player needs thermite when interacting with the door to start the vault opening sequence.
    var RequireThermite<public>:logic

    # Damage dealt to the active weakpoint each second. Negative numbers heal the weakpoint. Weakpoints can only be damaged while the vault sequence is active.
    var WeakpointDamagePerSecond<public>:float

    # Whether the weakpoint takes damage from weapons and items while vault sequence is active.
    var WeakpointTakesExternalDamage<public>:logic

    # Destroy the active weakpoint. Requires the device to be enabled. Must have active weakpoint.
    DestroyActiveWeakpoint<public>():void

    # Restores the active weakpoint to full health. Requires the device to be enabled. Must have active weakpoint.
    RestoreActiveWeakpoint<public>():void

    # Gets the active weakpoint's index starting at `0`, regardless of device's enabled state. Returns false if there is no active weakpoint, such as when the sequence is not active or directly after a weakpoint is destroyed.
    GetActiveWeakpointIndex<public>()<transacts><decides>:int

    # Gets the total number of weakpoints.
    GetWeakpointCount<public>():int

    # Get active weakpoint's health. If there is no active weakpoint, returns false.
    GetActiveWeakpointHealth<public>()<transacts><decides>:float

    # Set active weakpoint's health. Setting it to `0.0` or false will destroy the weakpoint. Clamps to maximum of WeakpointMaxHealth.
    SetActiveWeakpointHealth<public>(newHealth:float):void

    # The max health of this device's weakpoints.
    var<internal> MaxWeakpointHealth<public>:float
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `StartSequenceEvent` | `listenable(?agent)` | Arrives when the sequence starts. Sends who started it, or empty. |
| `OpenEvent` | `listenable(?agent)` | Arrives when the vault opens. Sends the last player who damaged a weakpoint, or the one who started the sequence. Can be empty when started from code. |
| `ActivateWeakpointEvent` | `listenable(tuple(?agent, int))` | Arrives when a weakpoint starts to glow. Sends who started the sequence (or empty) and the index from 0 to 4 in order of appearance. It cannot be damaged yet. |
| `WeakpointVulnerableEvent` | `listenable(tuple(?agent, int))` | Arrives when a weakpoint can be damaged. Sends the same values as `ActivateWeakpointEvent`. |
| `DestroyWeakpointEvent` | `listenable(tuple(?agent, int))` | Arrives when a weakpoint is destroyed. Sends the last player who damaged it (or the starter, or empty) and the index. |
| `RequireThermite` | `var logic` | Whether players need thermite to start the sequence at the door. |
| `WeakpointDamagePerSecond` | `var float` | How much health the active weakpoint loses each second. Negative numbers heal it. |
| `WeakpointTakesExternalDamage` | `var logic` | Whether weapons and items also damage weakpoints during the sequence. |
| `MaxWeakpointHealth` | `var float` | The max health of one weakpoint. Read-only from Verse. |

## Functions
`Enable`, `Disable` and `IsEnabled` come from `enableable`.

| Function | Description |
| --- | --- |
| `StartSequence` | Starts the sequence without thermite, or continues it if it was paused. |
| `PauseSequence` | Pauses the sequence and keeps the progress. Weakpoints take no damage while paused. |
| `ForceOpen` | Destroys the remaining weakpoints and opens the door. |
| `Reset` | Stops the sequence and restores every weakpoint to full health. See [bank_vault_device](../bank_vault_device/README.md) for how to use the vault again afterwards. |
| `IsSequenceActive` | Succeeds while the sequence is running. Fails while it is paused. |
| `GetWeakpointCount` | Returns the number of weakpoints. It cannot be called in an `if` condition, so store the result first. |
| `GetActiveWeakpointIndex` | Returns the index of the active weakpoint, from 0. Works while the vault is disabled. Fails if there is none. |
| `GetActiveWeakpointHealth` | Returns the health of the active weakpoint. Fails if there is none. |
| `SetActiveWeakpointHealth` | Changes the health of the active weakpoint, up to the maximum. `0.0` destroys it. |
| `DestroyActiveWeakpoint` | Destroys the active weakpoint. |
| `RestoreActiveWeakpoint` | Restores the active weakpoint to full health. |

## Related
- [bank_vault_device](../bank_vault_device/README.md)
- [vehicle_spawner_armored_transport_device](../vehicle_spawner_armored_transport_device/README.md)
