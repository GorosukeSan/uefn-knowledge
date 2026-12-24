# fort_ability_heal_point

> Summary: A part that heals the targets at a set time in an ability.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
`TargetQuery` of the [fort_template_ability](../fort_template_ability/README.md) decides who is healed: `fort_self_ability_target_query` for the user, or the [reticle](../fort_reticle_ability_target_query/README.md) for a teammate you aim at.

One part heals once. To heal gradually, line up several with `Time` at 1.0, 2.0 and 3.0.

## How to use it

(type-checked, v44.10)
```verse
using { /Fortnite.com/Abilities }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Heals whoever presses the button three times, one second apart
slow_heal_device := class(creative_device):
    @editable
    Button:button_device = button_device{}

    @editable
    HealAmount:float = 10.0

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Body := Agent.GetFortCharacter[].GetEntity[]):
            StartHeal(Body)

    StartHeal(Body:entity):void =
        Heals := for (Second := 1..3):
            fort_ability_heal_point:
                Time := Second * 1.0
                Amount := HealAmount
                Behavior := fort_heal_behavior.Health
        Ability := fort_template_ability{}
        set Ability.AbilityElements = Heals
        # Target the user of the ability
        set Ability.TargetQuery = option{fort_self_ability_target_query{}}
        Context := ability_context{}
        set Context.Instigator = option{Body}
        Used := Ability.Use(Body, Context)
        if (not Used?):
            Print("Could not use it")
```

The array made by `for` can go straight into `AbilityElements`. To heal everything at once, calling `Heal` on the `fort_character` is simpler than an ability.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_heal_point<native><public> := class<concrete>(fort_ability_timeline_element_point):
    @editable_number(float) {MinValue := option {0.000000}}
    Amount<native><public>:float = external {}

    @editable {}
    Behavior<native><public>:fort_heal_behavior = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Amount` | `float` | Amount to heal, 0 or more. |
| `Behavior` | `fort_heal_behavior` | Whether health or shield is restored ([fort_heal_behavior](../fort_heal_behavior/README.md)). |

## Related
- [fort_template_ability](../fort_template_ability/README.md)
