# Plugin-style extension with a root component plus descendant Actions / public events

> Summary: Put one "root" (a schedule, an interaction, a reward hub, an intake for happenings) in place, and leave the work to descendant Action components or to plugins that subscribe to other Managers' public events. You can add effects, rewards and missions without modifying existing features.
> Applies to: UEFN v43.00 | Confidence: Unverified (a design pattern; API names were checked against the declarations in the v43.00 digest)

## Problem / Background
- Adding a call to every feature each time for rewards, analytics, missions and effects increases coupling between features.

## Solution

The function and part names below, such as `ReceiveStateChanged`, `ReceiveUpdate`, `ApplyCurrent`, `SubmitAnalytics`, the Router and the Dispatching flag, are our own, written as examples for this pattern; they are not official APIs.

### 1. Root → descendant Actions (a schedule example)
- An abstract schedule base (derived classes: one-shot / repeat at an interval / repeat from a start date) computes a state (NotStarted / Ongoing / WaitingForNext / Ended) at a fixed interval and sends `ReceiveStateChanged(Old, New, Schedule)` to the descendant Action base components **only when it changes**. For Actions that need an update every tick, it also sends `ReceiveUpdate`.
- Teleport, sequence playback, HUD, mute and signboard display can all be added just by attaching an Action as a child.
- A parent-schedule reference (`?entity`) inherits the time, and allows an early start.
- **Do not give each schedule its own loop.** One clock component in the world wakes at the boundary of whole seconds, evaluates every schedule with `Evaluate(T)` and notifies only those whose state changed (the canonical page is [RealTimeClockAndSchedule](RealTimeClockAndSchedule.md)). Avoid a per-schedule `Sleep(1.0)` loop with a random start offset, because the number of wake-ups grows with the number of schedules and displayed numbers lined up side by side no longer switch in the same second.
- Even on a server that players join midway, play the sequence from the middle with a start notification that carries the elapsed time (Elapsed). Besides the entry point for state changes, give each Action an idempotent `ApplyCurrent(Snapshot)` for mid-game joins and time jumps. Devices return to their initial state at a round boundary, so forget the state and make it be re-sent.
- The debug time offset (an API like "make it N minutes before the start") is held in one place by the clock component (if each schedule holds one, things displayed side by side drift apart).

### 2. Root → descendant Actions (an interaction / purchase example)
A root derived from interactable calls `OnInteract(Agent)` of the descendant Action group for the player who meets the condition (for example, has purchased). An Action only needs to add Print / teleport and the like as child components.
- According to the v43.00 release notes (breaking changes), up to v42 `OnStarted` / StartedEvent of basic_interactable was called when a long press **completed**, and from v43 it is called when a long press **starts**. If you wrote completion handling in a Started handler, move it to `SucceededEvent`.

#### Sample: a root and its descendant Actions

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

reward_action_base<public> := class<abstract><final_super>(component):
    OnInteract<public>(Agent:agent):void = {}

reward_message_action<public> := class<final_super>(reward_action_base):
    @editable
    Text<public>:string = "reward"

    OnInteract<override>(Agent:agent):void =
        Print(Text)

# the root, on the same entity as the interactable; child entities carry the Actions
reward_root_component<public> := class<final_super>(component):
    var Subscriptions<private>:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Interactable := Entity.GetComponent[interactable_component]):
            set Subscriptions = array{Interactable.SucceededEvent.Subscribe(OnSucceeded)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnSucceeded<private>(Agent:agent):void =
        for (Action : Entity.FindDescendantComponents(reward_action_base)):
            Action.OnInteract(Agent)
```
(type-checked, v44.10)

The root only forwards "succeeded" and does not know what happens next. To add an effect, create a child entity and give it a subclass of `reward_action_base`. It is type-checked only and has not been run in UEFN.

### 3. A single intake for happenings (a hub)
- A feature only reports "what happened" to the intake with a `<castable>` key (step 2 of [EditableDesign](EditableDesign.md)).
- Place one intake in the world; it judges with descendant rule entities (key, prefix match on the sender, Required/Disallowed states, scoped counters, count thresholds) and runs the effect components on the same entity.
- Chains triggered during a report are protected against re-entry with a Queue plus a Dispatching flag, and an endless chain is cut off by a maximum number of items processed per report.
- Analytics submission has the same shape: a feature only calls `SubmitAnalytics(Agent, Key)`, and a Router on the same entity picks the destination by whether the key can be cast (the sender entity prevents wrong receipt).

### 4. Managers publish events and plugins subscribe
- Convention: each Manager publishes an `event(tuple(player, id))` (purchase, point changes, task start and completion, and so on).
- Mission management holds `@editable Missions:[]mission_base` (an array of an abstract class) and runs every mission's `Run()` and its completion notification in parallel with `race`. Each mission only Awaits other Managers' public events and increases progress. No change is needed on the other features' side.

## Anti-patterns
- Each feature calling rewards, analytics or missions directly.
- Sending a state change to every Action each tick even though the state has not changed.

## Related
- [RealTimeClockAndSchedule](RealTimeClockAndSchedule.md)
- [EditableDesign](EditableDesign.md)
- [SceneEventRouting](SceneEventRouting.md)
