# healing_args

> Summary: A struct that passes who, with what, and how much to `Heal`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Game`

## When to use it
Use it to score players who heal teammates or to total a support's healing. For the amount alone, `Character.Heal(20.0)` is enough. With this device, whoever presses the button heals everyone around.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }

# Whoever presses the button heals everyone in the area
medic_station_device := class(creative_device):
    @editable
    Button:button_device = button_device{}

    @editable
    HealArea:volume_device = volume_device{}

    @editable
    HealAmount:float = 25.0

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Healer:agent):void =
        for:
            Agent : HealArea.GetAgentsInVolume()
            Target := Agent.GetFortCharacter[]
        do:
            Args := healing_args:
                Instigator := option{Healer.GetInstigator()}
                Amount := HealAmount
            Target.Heal(Args)
```

`Instigator` does not accept an `agent` as it is, so convert it with `GetInstigator()`. The receiving side reads it from `Instigator` of [healing_result](../healing_result/README.md).

## Declaration
```verse
# Parameters for common healing functions on Fortnite objects.
healing_args<native><public> := struct:
    # Player, agents, etc. that instigated the healing of the object.
    Instigator<native><public>:?game_action_instigator = external {}

    # Player, weapon, vehicle, etc. that healed the object.
    Source<native><public>:?game_action_causer = external {}

    # Amount of healing to apply to the object.
    Amount<native><public>:float
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Instigator` | `?game_action_instigator` | Who healed. Make it with `Agent.GetInstigator()`. |
| `Source` | `?game_action_causer` | What healed. Optional. |
| `Amount` | `float` | How much to heal. |
