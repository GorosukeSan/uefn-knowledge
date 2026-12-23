# Spawn enemies in waves and advance when a wave is cleared

> Summary: For defense-style "next wave after all are eliminated". An NPC spawner produces a set number, and the survivors are counted before moving on.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background
The wave logic has to know how many enemies are still alive. Counting spawn requests instead of actual spawns can leave the wave waiting for enemies that never appeared.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

wave_spawner_device := class(creative_device):

    @editable
    Spawner:npc_spawner_device = npc_spawner_device{}

    @editable
    MessageDevice:hud_message_device = hud_message_device{}

    # Fired after every wave has been cleared
    @editable
    ClearTrigger:trigger_device = trigger_device{}

    # Number of NPCs per wave
    @editable
    WaveSizes:[]int = array{3, 5, 8}

    @editable
    SpawnIntervalSeconds:float = 0.5

    @editable
    RestSeconds:float = 5.0

    # Delay so that a wave is not judged cleared right after spawning
    SettleSeconds:float = 1.0
    CheckIntervalSeconds:float = 0.5

    var AliveCount:int = 0
    var Subscriptions:[]cancelable = array{}

    WaveText<localizes>(Wave:int):message = "Wave {Wave}"

    OnBegin<override>()<suspends>:void =
        # Clear what a previous run may have left
        set AliveCount = 0
        set Subscriptions = array:
            Spawner.SpawnedEvent.Subscribe(OnSpawned)
            Spawner.EliminatedEvent.Subscribe(OnEliminated)
        Spawner.Enable()
        for (WaveIndex -> Size : WaveSizes):
            RunWave(WaveIndex + 1, Size)
        ClearTrigger.Trigger()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    RunWave(Wave:int, Size:int)<suspends>:void =
        Sleep(RestSeconds)
        MessageDevice.Show(WaveText(Wave), ?DisplayTime := 3.0)
        for (Index := 1..Size):
            Spawner.Spawn()
            Sleep(SpawnIntervalSeconds)
        Sleep(SettleSeconds)
        loop:
            if (AliveCount <= 0):
                break
            Sleep(CheckIntervalSeconds)

    OnSpawned(Agent:agent):void =
        set AliveCount += 1

    OnEliminated(Result:device_ai_interaction_result):void =
        set AliveCount -= 1
```

### How it flows
1. Subscribe to the spawn and elimination events, then enable the spawner.
2. For each wave, rest, then spawn the set number one at a time.
3. Watch until the alive count reaches 0, and after the last wave fire `ClearTrigger`.

The events change the alive count and `RunWave` does the waiting. `RunWave` only reads `AliveCount`, so it does not need to know how an enemy was eliminated.

### Explanation
#### Count what appeared, not what you asked for
```verse
# fragment
        set Subscriptions = array:
            Spawner.SpawnedEvent.Subscribe(OnSpawned)
            Spawner.EliminatedEvent.Subscribe(OnEliminated)
        Spawner.Enable()
```
`Spawn` only tries to spawn and returns nothing. Adding one per call would also count NPCs that never appeared, for example because of the spawner's limit, and the wave would wait for enemies that do not exist. So the count goes up on `SpawnedEvent`, when one actually appears ([Spawn](../../verse-api/Fortnite/npc_spawner_device/Spawn.md)).

Subscribe before `Enable`. Subscribing afterwards risks missing whatever appeared in between. The subscriptions are all cancelled together in `OnEnd`.

#### Make one wave a function that can wait
```verse
# fragment
        for (WaveIndex -> Size : WaveSizes):
            RunWave(WaveIndex + 1, Size)
```
The body of a `for` can call `<suspends>` functions. The loop does not move to the next element until `RunWave` returns, so "next wave after the last one is done" needs no state to manage. The index starts at 0, hence the `+ 1` for display ([for](../../verse-language/for.md)).

Inside `RunWave`, `for (Index := 1..Size)` includes both ends, so it runs exactly `Size` times. The rest sits at the start of a wave so that the first wave also gets a preparation time.

#### Check the state for "all eliminated" instead of awaiting an event
```verse
# fragment
        loop:
            if (AliveCount <= 0):
                break
            Sleep(CheckIntervalSeconds)
```
If you wait with `EliminatedEvent.Await()` and everything has already been eliminated before the wait starts, no further signal comes. Events are not stored up ([event and task](../01_VerseLanguage/EventAndTaskSemantics.md)). Looking at the current number works whenever the eliminations happened.

The comparison is `<= 0` rather than `= 0` so that an unexpected extra elimination that takes the count negative does not stall the wave.

#### Do not mistake the zero right after spawning for a cleared wave
```verse
# fragment
        Sleep(SettleSeconds)
```
Right after `Spawn` the NPC may not have appeared yet, so the count can still be 0. Starting to watch at once would move on before anything showed up. Even with `SpawnIntervalSeconds` between spawns, the last one needs a grace period, so wait a little before checking.

The delay is a margin, not a guarantee. Raise it where spawning is slow.

#### Keep the handlers to changing the number
`OnSpawned` and `OnEliminated` ignore their parameters. A function passed to `Subscribe` has to accept the argument of the event's type.

They neither wait nor start the next wave; they change the number by one and finish. All progress stays in the single flow that starts in `OnBegin`, so two waves never run at once.

### How to place it
1. Place an NPC Spawner and assign it to `Spawner`. Turn off its automatic spawning and set its total limit above the sum of all waves.
2. Assign a HUD Message device to `MessageDevice`.
3. Assign the trigger to run on completion to `ClearTrigger`.
4. List the size of each wave in `WaveSizes`.

### Variations
#### Move on after a time limit
```verse
# fragment: replaces RunWave; moves on when time runs out
    @editable
    WaveLimitSeconds:float = 90.0

    RunWave(Wave:int, Size:int)<suspends>:void =
        Sleep(RestSeconds)
        MessageDevice.Show(WaveText(Wave), ?DisplayTime := 3.0)
        for (Index := 1..Size):
            Spawner.Spawn()
            Sleep(SpawnIntervalSeconds)
        Sleep(SettleSeconds)
        race:
            loop:
                if (AliveCount <= 0):
                    break
                Sleep(CheckIntervalSeconds)
            Sleep(WaveLimitSeconds)
```
`race` makes "all eliminated" compete with the time limit. Survivors simply join the next wave.

#### Endless waves
```verse
# fragment: replaces the for loop and ClearTrigger in OnBegin; repeats forever, growing each time
    OnBegin<override>()<suspends>:void =
        # Clear what a previous run may have left
        set AliveCount = 0
        set Subscriptions = array:
            Spawner.SpawnedEvent.Subscribe(OnSpawned)
            Spawner.EliminatedEvent.Subscribe(OnEliminated)
        Spawner.Enable()
        var Wave:int = 1
        loop:
            RunWave(Wave, 2 + Wave)
            set Wave += 1
```
Each wave has one more enemy. Also check the spawner limit on how many can exist at once.

## Anti-patterns
- Having no way out when an enemy gets stuck or falls. The alive count never drops; add the time limit variation. Whether `EliminatedEvent` arrives for NPCs removed by falling has not been checked.
- Handling an NPC immediately after spawning. See [NPC spawners and NPC control](../04_Gameplay_Platform/NpcSpawnerDevices.md).

Verification: the sample and fragments are type-checked on v44.10. Behavior in UEFN is unverified.

## Related
- [NPC spawners and NPC control](../04_Gameplay_Platform/NpcSpawnerDevices.md)
- [First to N points wins](RoundScore.md)
