# device_ai_interaction_result
> Summary: The pair of "who" and "to whom" sent by events of devices that spawn guards and animals.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
You receive it from `EliminatedEvent` and `DamagedEvent` of `guard_spawner_device`, `TamedEvent` of the wildlife spawner and similar events. Ordinary device events pass a single `agent`; here both the NPC and the other side matter, so there are two.

Which one is `Source` and which is `Target` depends on the event. Do not guess from the names; check the description of the event, for example in [guard_spawner_device](../guard_spawner_device/README.md).

Both are `?agent`. There may be no other side, for example when a player did not cause it, so receive it as `if (Player := player[Result.Source?])`.

## Declaration
```verse
# Payload of `device_event_ai_interaction`.
device_ai_interaction_result<native><public> := struct<epic_internal>:
    # Optional agent that triggered the interaction
    Source<native><public>:?agent

    # Optional agent targeted by `Source`.
    Target<native><public>:?agent
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Source` | `?agent` | The one who acted, or `false`. |
| `Target` | `?agent` | The one `Source` acted on, or `false`. |
