# Scene Graph Input (entities receive input as scene_events; experimental in v44.00)

> Summary: How to use Scene Graph Input, added in v44.00, and what to watch for. Subscribe an entity with `player_input.Subscribe(entity, priority)`, receive `logic_input_event` and the like in a component's `OnReceive`, and let the higher-priority receiver consume the event so it does not flow down. In v44.00 it is `@experimental` and cannot be used in an island you publish, so in a published island keep using the existing `GetInputEvents` subscriptions.
> Applies to: UEFN v44.00

## Problem / Background
- Existing input awaited or subscribed to each event from `GetPlayerInput[Player]` → `AddInputMapping` → `GetInputEvents(Action)`, and when screens (menus, HUD) and game controls competed for the same input, you had to manage the order yourself.
- v44.00 added a mechanism that delivers input to entities as scene_events, hands them out in priority order and stops at a consume (`/Verse.org/Input`; `@available{MinUploadedAtFNVersion := 4400}`, `@experimental`). It did not exist in UEFN up to v43.12.

## Solution

### 1. Declarations (digest (v44.00))
| Declaration | Meaning |
|---|---|
| `player_input.Subscribe<public>(E:entity, Priority:rational)<transacts>:cancelable` | Delivers this player's `input_event` to E. Delivered from the largest Priority down; the same Priority goes in subscription order. Continues until cancelled. While E is outside the scene nothing is delivered, and when it returns, delivery resumes without re-subscribing |
| `player_input.AddMapping<public>(InputMapping)<transacts>:cancelable` | Enables an input_mapping. Each call keeps one hold, and the mapping stays enabled until every hold is released. Cancelling releases only the hold of that call. `RemoveInputMapping` does not release this hold |
| `input_event(t) := class<epic_internal>(scene_event)` | `Player`, `Action:input_action(t)`, `Value:t`, `Phase:input_evaluation_phase`, `ElapsedSeconds` |
| `logic_input_event` / `float_input_event` / `vector_input_event` | Cast to one of these three when receiving. You cannot match the generic `input_event(t)` directly |
| `input_evaluation_phase` | `BeginDetect` → `DetectionOngoing` → `TriggerActivation` or `CancelActivation` → `EndDetect` (most "when pressed" cases are TriggerActivation) |
| `InputPriorities` | `Modal` (confirmation dialogs) > `Menu` (pause, inventory, and so on) > `HUD` (radial menu, quick slots) > `Game` (game controls; lowest). The gaps between them are wide, so you can slot your own priority in between |

### 2. How to receive
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Input }
using { /Verse.org/Assets }

# The receiving component (a simple single-player example). When OnReceive returns true the event is consumed, so lower priorities do not get it
menu_input_component<public> := class<final_super>(component):
    @editable
    MenuMapping:?input_mapping = false

    var Subs:[]cancelable = array{}

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (E := logic_input_event[SceneEvent], E.Phase = input_evaluation_phase.TriggerActivation):
            HandlePress(E.Player)
            return true
        false

    HandlePress(Player:player):void =
        Close()

    # Caller: call this from the code that opens the menu. It takes the subscription and the mapping hold
    Open<public>(Player:player):void =
        if (Input := GetPlayerInput[Player], Mapping := MenuMapping?):
            set Subs = array{Input.Subscribe(Entity, InputPriorities.Menu), Input.AddMapping(Mapping)}

    # Cancel both when closing
    Close<public>():void =
        for (S : Subs):
            S.Cancel()
        set Subs = array{}
```
(type-checked, v44.00)
- The subscription and `AddMapping` return cancelables, so keep them only while open and Cancel them on close or at the end (handled the same way as in [Managing subscriptions and cancelables](SubscriptionAndCancelables.md)).
- `AddMapping` is reference-counted, so even when several screens use the same mapping, the one that closes first does not remove the other's hold. Do not mix it with the existing `AddInputMapping` / `RemoveInputMapping`.

### 3. Known limitations (release notes (v44.00))
- It is experimental, so an island that uses it cannot be published.
- Events arrive only on the server.
- Consuming does not stop Fortnite's own actions (movement, jumping and so on). Disable the actions you want to stop by other means.
- Comparing input actions with `=` can fail even for the same action. Do not rely on comparison to tell actions apart, for example by giving each receiving component its own action to handle.
- The `Left` component of `Move` is positive when moving right (UE's "right is positive" is kept; same as step 7 of [01_VerseLanguage/SpatialMathTypes](../01_VerseLanguage/SpatialMathTypes.md)).

### 4. Notes from the official documentation
- **Consume affects only one event (one phase).** Consuming `TriggerActivation` still lets the other phases of the same press reach lower priorities. To block completely, consume every phase. Consumed events also do not reach `GetInputEvents` delegates (if you keep press/release state, do not consume `EndDetect`).
- **To react once per press, use `BeginDetect`.** `TriggerActivation` of `Character.Jump` arrives twice, on press (`Value` true) and release (false). The lifecycle starts with `BeginDetect`. Then `TriggerActivation` arrives if the input activates, or `CancelActivation` if it does not. Either way it ends with `EndDetect`.
- **Cancelling the last hold of `AddMapping` removes the mapping from the player.** The built-in `Character.TraversalMapping` is no exception: remove it and the player cannot move or jump. Keep holds on `Character` module mappings while the player is playing.
- **Events from unnamed actions in a mapping also arrive.** Always check `Event.Action`. Mapping priority cannot be set.
- **Subscription lifetime**: after `RemoveFromParent()` the entity stops receiving but the subscription stays; returning it resumes. Calling `cancel` twice, or after the player left, is safe.
- **Do not subscribe both an entity and its child.** Events flow down from the subscribed entity, so the child receives twice.
- According to the official documentation, `PlayerRemovedEvent` can also arrive at session start for a player who is still there. Before cleanup, make sure the player is not in `GetPlayers()`. `Player.IsActive[]` does not work here, because it still succeeds for the leaver at this moment.
- Actions available only with Fortnite's standard controls reach nothing unless a mapping containing them is enabled with `AddMapping`.
- The v44.00 release notes also announce fixes such as inputs being lost on packet loss.
- The official example compares actions with `Event.Action = Character.Jump`. Because of the limitation in 3, do not rely on this form in v44.00.

## Anti-patterns
- Building UI input on Scene Graph Input in a published island (experimental in v44.00).
- Assuming that consuming also stops Fortnite's own actions.
- Dispatching by comparing input actions with `=`.
- Discarding the cancelable of `AddMapping` and trying to release it with `RemoveInputMapping` (the hold is not released).

## Related
- [Managing subscriptions and cancelables](SubscriptionAndCancelables.md)
- [Consuming a scene_event](SceneEventConsumption.md)
- [03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md)
