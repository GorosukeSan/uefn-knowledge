# Characters

> Summary: Functions that take an `agent` and return the character it controls, or a value you can pass as "who dealt this damage".
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## When to use it
Events from buttons and triggers give you an `agent`. An `agent` only says who it is and has no position or health. To deal damage, move the player or check whether they are crouching, get the `fort_character` with [GetFortCharacter](GetFortCharacter.md) first.

`GetInstigator` is for telling `Damage` who caused it. Use it when damage dealt from Verse, such as a trap or a custom weapon, should be credited to a player.

## How to use it
This device damages everyone except the player who pressed the button, and records that player as the source.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }

shock_button_device := class(creative_device):

    @editable
    ShockButton:button_device = button_device{}

    @editable
    DamageAmount:float = 20.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{ShockButton.InteractedWithEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        # An agent cannot be passed as is, so convert it to an instigator
        Shock := damage_args{Instigator := option{Agent.GetInstigator()}, Amount := DamageAmount}
        for:
            Player : GetPlayspace().GetPlayers()
            Player <> Agent
            Character := Player.GetFortCharacter[]
            Character.IsActive[]
        do:
            Character.Damage(Shock)
```

`Damage(20.0)` with only an amount also lowers health, but leaves no record of who did it. The `Instigator` field of `damage_args` does not accept an `agent` directly, so `GetInstigator()` converts it.

On the receiving side, take `Instigator` from the `damage_result` of `DamagedEvent` and call `GetInstigatorAgent[]` to get the `agent` back. In v44.00 the returned `agent` was the same player. To also pass which weapon or trap it was, see section 8 of [health and damage](../../../uefn/04_Gameplay_Platform/HealthPipeline.md).

`GetFortCharacter[]` and `IsActive[]` are in the `for` conditions, so players without a character and players who are down are skipped.

## Declaration
```verse
# Returns the `fort_character` for `InAgent`. Fails if `InAgent` is not a `fort_character`.
(InAgent:agent).GetFortCharacter<native><public>()<transacts><decides>:fort_character

# Returns a `game_action_instigator` interface for `InAgent`.
(InAgent:agent).GetInstigator<native><public>()<transacts>:game_action_instigator
```

## Functions
| Function | Description |
| --- | --- |
| [GetFortCharacter](GetFortCharacter.md) (extension) | Returns the character the `agent` controls. Fails if there is none. |
| `GetInstigator` (extension) | Turns an `agent` into a value you can pass as the source of damage. Does not fail. |

## Related
- [fort_character](../fort_character/README.md)
- [game_action_instigator](../game_action_instigator/README.md)
