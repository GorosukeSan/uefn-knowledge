# player_input.Subscribe

> Summary: Subscribes E to receive input_event scene events for this player's input actions. Delivery is in descending Priority order; entries with equal Priority receive events in subscription order. A component that returns true from its OnReceive consumes the event and stops delivery to lower-priority subscribers. See InputPriorities for the predefined priority bands. The subscription lasts until it is cancelled. While E is not in the scene it receives no events; once it is back in the scene it receives them again, without subscribing again.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Input`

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
(Unverified)
