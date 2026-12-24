# healing_result

> Summary: Arrives when something is healed: who healed whom, and by how much.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Game`

## When to use it
You get it on `HealedEvent` of [healable](../healable/README.md) and `HealedShieldEvent` of [shieldable](../shieldable/README.md). Show the number above the player's head, or give a point to the healer.

```verse
OnHealed(Result:healing_result):void =
    if:
        Healer := Result.Instigator?.GetInstigatorAgent[]
    then:
        ScoreManager.Activate(Healer)
```

`Instigator` and `Source` are `false` when, for example, code healed with an amount only. It has the same shape as [damage_result](../damage_result/README.md), so you can handle both alike.

## Declaration
```verse
# Results for healing events on Fortnite objects.
healing_result<native><public> := struct<epic_internal>:
    # Object that was healed.
    Target<native><public>:healable

    # Amount of healing applied to `Target`.
    Amount<native><public>:float

    # Player, agent, etc. that instigated healing of the `Target`. Can be false when damage is instigated by code, the environment, etc.
    Instigator<native><public>:?game_action_instigator = external {}

    # Player, weapon, vehicle, etc. that healed `Target`. Can be false when damage is caused by code, the environment, etc.
    Source<native><public>:?game_action_causer = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Target` | `healable` | Who was healed. |
| `Amount` | `float` | How much was healed. |
| `Instigator` | `?game_action_instigator` | Who healed, or `false` if unknown. |
| `Source` | `?game_action_causer` | What healed, or `false` if unknown. |
