# A state machine built from an entity tree (sequence → node → transition → condition) and start signals

> Summary: A state machine that expresses the flow of a game as an entity hierarchy. On entering a node it SendDowns "activate" to everything beneath it, on leaving it SendDowns "deactivate", and the features beneath run only in between. Conditions notify with SendUp when they change, with no polling. Adding a mode or changing the flow needs no Verse change.
> Applies to: UEFN v43.00 | Confidence: Unverified (a design pattern; API names were checked against the declarations in the v43.00 digest)

## Problem / Background
- You want to switch features (spawners, countdown, HUD, input) on and off per phase of the game, but if each feature knows the phase, they become coupled.
- Evaluating conditions every frame is wasteful.

## Solution

### 1. Only two kinds of start and stop signals
SendDown `activated_event` / `deactivated_event` (entering and leaving a node are derived from them) to everything beneath. **"Place it where the activation signal reaches"** is the placement rule common to all features.

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# The start and stop signals (our own; the node enter/leave types are omitted here and sent directly)
activated_event<public> := class(scene_event){}

deactivated_event<public> := class(scene_event){}

# A component for a feature that runs only while active (Countdown and so on)
countdown_feature_component<public> := class<final_super>(component):
    StartEvent:event() = event(){}
    StopEvent:event() = event(){}

    Work()<suspends>:void =
        Sleep(Inf)

    OnSimulate<override>()<suspends>:void =
        loop:
            StartEvent.Await()
            race:
                Work()
                StopEvent.Await()

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (activated_event[SceneEvent]) then StartEvent.Signal()
        else if (deactivated_event[SceneEvent]) then StopEvent.Signal()
        false

# The sender (node): SendDown to everything beneath when entering and when leaving
node_component<public> := class<final_super>(component):
    Enter():void =
        Entity.SendDown(activated_event{})

    Exit():void =
        Entity.SendDown(deactivated_event{})
```
(type-checked, v44.00)

### 2. The shape of the tree
```
Sequence (sequence_component)          ← RunSequence at round start, stops at the end
├─ Node_Lobby (node_component)
│  ├─ Countdown (countdown_component)  ← a feature that runs only while active
│  └─ ToPlay (transition_component, Target=Node_Play, Priority=0)
│     └─ Cond (countdown_finished_condition)   ← one condition directly beneath
└─ Node_Play (node_component)
   └─ Spawner ...
```
- Run a node so that after Enter, `defer: Exit(Reason)` always passes through the exit handling.
- Wait for the child transitions to be ready before evaluating. If several are satisfied at the same time, choose by Priority.
- Return the result as `result(transition_result, node_error)`, and treat things such as a node not being found as Failed.
- Put a `Sleep(0.0)` between leaving one node and entering the next.

### 3. Condition components
- The base has only `IsSatisfied()<decides><transacts>` and `NotifyChanged()` (SendUp).
- Combining parts `condition_all` / `condition_any` (with no children, all is satisfied and any is not).
- A concrete condition goes in the condition Kit of the feature that owns its material, and only receives the related event in OnReceive and calls NotifyChanged.

### 4. Mode selection is also expressed as a tree
The mode-selection component holds no input; a UI button calls `Select(Mode:entity)`. If it is not active or already decided it ignores the call; once decided it notifies everyone with mode_changed, and on stop it clears the selection. The branch is a "mode selected condition (Mode := entity)" under a transition. Adding a mode is only adding an entity.

## Anti-patterns
- A feature asking "which phase is it now?" with an enum and deciding for itself.
- Polling conditions every frame.

## Related
- [GameLoopStepPattern](GameLoopStepPattern.md)
- [SceneEventConsumption](SceneEventConsumption.md)
- [SystemKitFolderConvention](SystemKitFolderConvention.md)
