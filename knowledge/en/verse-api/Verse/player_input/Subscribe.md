# player_input.Subscribe

> Summary: Subscribes E to receive input_event scene events for this player's input actions. Delivery is in descending Priority order; entries with equal Priority receive events in subscription order. A component that returns true from its OnReceive consumes the event and stops delivery to lower-priority subscribers. See InputPriorities for the predefined priority bands. The subscription lasts until it is cancelled. While E is not in the scene it receives no events; once it is back in the scene it receives them again, without subscribing again.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/Input`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# Subscribes E to receive input_event scene events for this player's input actions. Delivery is in descending Priority order; entries with equal Priority receive events in subscription order. A component that returns true from its OnReceive consumes the event and stops delivery to lower-priority subscribers. See InputPriorities for the predefined priority bands.
# The subscription lasts until it is cancelled. While E is not in the scene it receives no events; once it is back in the scene it receives them again, without subscribing again.
Subscribe<public>(E:entity, Priority:rational)<transacts>:cancelable = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Behavior in the editor
- Verified (v44.00, in the editor; number of logic_input_event received and separately counted JumpedEvent): `Press Space twice: before adding TraversalMapping / after adding / a higher-priority subscriber consumes it / all cancelled` → 0 before adding (the jump happened); after adding, the 2 subscribers got Begin 2, Trigger 4, End 2; with consuming, the lower-priority one got 0; after Cancel, 0. Note: subscribing alone delivers nothing; `AddMapping` is needed

## Example
```verse
using { /Verse.org/Input }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

SubscribeMenu(Input:player_input, Target:entity)<transacts>:cancelable =
    # Target の component が OnReceive で入力イベントを受け取る
    Input.Subscribe(Target, InputPriorities.Menu)
```
