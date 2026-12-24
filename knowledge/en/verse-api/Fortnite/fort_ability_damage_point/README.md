# fort_ability_damage_point

> Summary: A part that damages the targets at a set time in an ability.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Use it for attacks that land 0.3 seconds after a windup, for example. The ability, not this part, decides who is hit. For people in front, set a [wedge query](../fort_wedge_ability_target_query/README.md) as `TargetQuery`.

## How to use it
Here, whoever presses the button sweeps the area in front.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Abilities }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Abilities }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Whoever presses the button sweeps 4 m ahead after 0.3 seconds
sweep_attack_device := class(creative_device):
    @editable
    Button:button_device = button_device{}

    @editable
    DamageAmount:float = 40.0

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Body := Agent.GetFortCharacter[].GetEntity[]):
            Sweep(Body)

    Sweep(Body:entity):void =
        Hit := fort_ability_damage_point:
            Time := 0.3
            Amount := DamageAmount
            Behavior := fort_damage_behavior.EffectiveDamage
        Ability := fort_template_ability{}
        set Ability.AbilityElements = array{Hit}
        set Ability.TargetQuery = option:
            fort_wedge_ability_target_query:
                Targets := array{fort_target_query_affiliation.Hostile}
                Radius := 400.0
                Angle := DegreesToRadians(90.0)
                Height := 200.0
        Context := ability_context{}
        set Context.Instigator = option{Body}
        Used := Ability.Use(Body, Context)
        if (not Used?):
            Print("Could not use it")
```

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_damage_point<native><public> := class<concrete>(fort_ability_timeline_element_point):
    @editable_number(float) {MinValue := option {0.000000}}
    Amount<native><public>:float = external {}

    @editable {}
    Behavior<native><public>:fort_damage_behavior = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Amount` | `float` | Amount of damage, 0 or more. |
| `Behavior` | `fort_damage_behavior` | Whether health or shield is reduced ([fort_damage_behavior](../fort_damage_behavior/README.md)). |

## Related
- [fort_template_ability](../fort_template_ability/README.md)
