# sentry_device

> Summary: Spawns a bot that guards its position and attacks players who come near. Verse can change its team and alert state.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for a guard at an entrance or a turret that players can hack. For enemies that walk around looking for players, use [guard_spawner_device](../guard_spawner_device/README.md) ([choosing an enemy device](../creature_spawner_device/README.md)).

## How to use it
Holding a button on this terminal makes the sentry fight for your team for 20 seconds.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

sentry_hack_device := class(creative_device):

    @editable
    Terminal:button_device = button_device{}

    @editable
    Sentry:sentry_device = sentry_device{}

    @editable
    HoldSeconds:float = 3.0

    @editable
    AllySeconds:float = 20.0

    OnBegin<override>()<suspends>:void =
        Terminal.SetInteractionTime(HoldSeconds)
        loop:
            Hacker := Terminal.InteractedWithEvent.Await()
            Terminal.Disable()
            Sentry.JoinTeam(Hacker)
            Sleep(AllySeconds)
            Sentry.ResetTeam()
            Terminal.Enable()
```

`JoinTeam` puts the sentry on the same team as the person you pass, and `ResetTeam` returns it to its original team. You do not need to remember the original team yourself.

### Ignoring and chasing
For stealth, combine these three.

- `Pacify`: keeps it from attacking, for example during an intro scene.
- `EnableAlert`: lets it go on alert again. Use it to bring back a sentry you stopped with `Pacify`.
- `Target(Agent)`: chooses whom to aim at. It does not target people on its own team.

### Receiving state changes
`AlertedEvent` sends the person who was noticed, and `AttackingEvent` the person under attack. `ExitsAlertEvent`, when the alert ends, sends nobody.

## Behavior and notes
- `EliminatedEvent` sends the person who eliminated the sentry, or `false` when it was not a person.
- `EntersAlertCooldownEvent` arrives when the sentry has lost all of its targets and its alert starts to cool down. The digest comment says "enters the alert state", but it does not mean that someone was noticed. For that, use `AlertedEvent`, which also tells you who.
- By default, a defeated sentry comes back after 1 second (*Respawn on a Timer*). Turn that off when beating it should open the way, or when you clean it up with `DestroySentry`.

## Declaration
```verse
# Generates an AI bot that spawns in a location and usually attacks players when they come in range.
sentry_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the sentry is alerted to an `agent`.
    # Sends the `agent` who alerted the sentry.
    AlertedEvent<public>:listenable(agent) = external {}

    # Signaled when the sentry exists the alert state.
    ExitsAlertEvent<public>:listenable(tuple()) = external {}

    # Signaled when the sentry enters the alert state.
    EntersAlertCooldownEvent<public>:listenable(tuple()) = external {}

    # Signaled when a sentry attacks an `agent`.
    # Sends the `agent` who is being attacked.
    AttackingEvent<public>:listenable(agent) = external {}

    # Signaled when a sentry is eliminated.
    # Sends the `agent` that eliminated the sentry. If the sentry was eliminated by a non-agent then `false` is returned.
    EliminatedEvent<public>:listenable(?agent) = external {}

    # Signaled when the sentry eliminates a creature.
    EliminatingACreatureEvent<public>:listenable(tuple()) = external {}

    # Signaled when a sentry eliminates an `agent`.
    # Sends the `agent` who was eliminated by the sentry.
    EliminatingAgentEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Spawns the sentry.
    Spawn<public>():void = external {}

    # Destroys the current sentry.
    DestroySentry<public>():void = external {}

    # Sets the sentry to the same team `Agent` is on.
    JoinTeam<public>(Agent:agent):void = external {}

    # Resets the sentry to the original team designated in the device options.
    ResetTeam<public>():void = external {}

    # Puts the sentry into the pacify state, preventing from entering the alert (attacking) state.
    Pacify<public>():void = external {}

    # Puts the sentry into the alert state.
    EnableAlert<public>():void = external {}

    # Sets the sentry to target `Agent`. The sentry will not target agents on the same team as the sentry.
    Target<public>(Agent:agent):void = external {}

    # Resets the alert state.
    ResetAlertCooldown<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `AlertedEvent` | `listenable(agent)` | Sends the `agent` who alerted the sentry. |
| `ExitsAlertEvent` | `listenable(tuple())` | Arrives when the sentry leaves the alert state. |
| `EntersAlertCooldownEvent` | `listenable(tuple())` | Arrives when the sentry has lost all of its targets. |
| `AttackingEvent` | `listenable(agent)` | Sends the `agent` being attacked. |
| `EliminatedEvent` | `listenable(?agent)` | Sends the `agent` who eliminated the sentry, or `false` if it was not an agent. |
| `EliminatingACreatureEvent` | `listenable(tuple())` | Arrives when the sentry eliminates a creature. |
| `EliminatingAgentEvent` | `listenable(agent)` | Sends the `agent` the sentry eliminated. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `Spawn` | Spawns the sentry. |
| `DestroySentry` | Destroys the current sentry. |
| `JoinTeam` | Puts the sentry on the person's team. |
| `ResetTeam` | Returns the sentry to its original team. |
| `Pacify` | Keeps the sentry from entering the alert state. |
| `EnableAlert` | Lets the sentry go on alert again after `Pacify`. |
| `Target` | Chooses whom to target. Teammates are not targeted. |
| `ResetAlertCooldown` | Resets the alert state. |
