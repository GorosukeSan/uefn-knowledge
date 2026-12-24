# health_adjustment_modifier
> Summary: A part that changes the amount of damage or healing before it reaches the health. Add armor, weak points or critical hits without touching the attacking code.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/HealthPipeline`

## How to use it
Override `Evaluate` in a derived class and return the changed [entry](../health_adjustment_entry/README.md). This one halves fire damage only.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }

fire_damage_tag := class(tag){}

fire_guard_modifier := class(health_adjustment_modifier):
    Scale:float = 0.5

    Evaluate<override>(InValue:health_adjustment_entry)<reads>:health_adjustment_entry =
        if (InValue.HealthDelta > 0.0, IsFire[InValue]):
            health_adjustment_entry:
                HealthDelta := InValue.HealthDelta * Scale
                Categories := InValue.Categories
        else:
            InValue

    IsFire(InValue:health_adjustment_entry)<reads><decides>:void =
        FireTags := for (Category : InValue.Categories, FireTag := fire_damage_tag[Category]) { FireTag }
        FireTags.Length > 0

# Attach this to the entity with the health_component
fire_armor_component := class<final_super>(component):
    var ArmorHandle:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Health := Entity.GetComponent[health_component]):
            set ArmorHandle = option{Health.DamageModifiers.AddModifier(fire_guard_modifier{})}

    OnEndSimulation<override>():void =
        if (Handle := ArmorHandle?):
            Handle.Cancel()
        set ArmorHandle = false
        (super:)OnEndSimulation()
```

The only way to remove it is the `cancelable` returned by `AddModifier`. Always keep it, and `Cancel` it when the armor comes off or the effect ends.

## Behavior and notes
### Where to attach it
There are three places, and their results are multiplied.

| Place | Good for |
| --- | --- |
| `Modifiers` of the event | A multiplier for one hit, such as a critical |
| `DamageModifiers` of a pool | A matchup of one layer, such as "double against shields" |
| `DamageModifiers` of the `health_component` | Effects on the whole body, such as armor or invincibility |

If any of them returns 0, the damage is cancelled and does not move on to the next pool.

### Depending on the attacker
Inside `Evaluate` you can read `Context`, `Target` and `Pool`; `Context?.Instigator?`, for example, is the attacker. They hold values only during the calculation and are `false` before and after it (v44.00). Do not read them from other functions.

### Copy Categories as well
You return a new `health_adjustment_entry`. If you forget `Categories`, later modifiers can no longer tell the kind.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Modifiers evaluate individual adjustment entries: real entry in, modified entry out
# (health_adjustment_entry is <reads>-constructible, so a <reads> body can build the modified entry).
# Evaluation state (Context/Target/Pool) is delivered through vars at the time of adjustment evaluation.
health_adjustment_modifier<public> := class(modifier(health_adjustment_entry)):
    var Context<protected>:?health_adjustment_context = external {}

    var Target<protected>:?entity = external {}

    var Pool<protected>:?health_pool_entry = external {}

    PreEvaluate<public>(InContext:?health_adjustment_context, InTarget:?entity, InPool:?health_pool_entry)<transacts>:void = external {}

    PostEvaluate<public>()<transacts>:void = external {}

    Evaluate<override>(InValue:health_adjustment_entry)<reads>:health_adjustment_entry = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Context` | `?health_adjustment_context` | Who caused it. Set only during the calculation. |
| `Target` | `?entity` | The receiving entity. Set only during the calculation. |
| `Pool` | `?health_pool_entry` | The pool being calculated. Set only during the calculation. |

## Functions
| Function | Description |
| --- | --- |
| `Evaluate` | Takes an entry and returns the changed one. Returns it unchanged by default. Made to be overridden. |
| `PreEvaluate` | Called before the calculation to fill the three fields. |
| `PostEvaluate` | Called after the calculation to clear the three fields. |

## Related
- [Health](../../../uefn/04_Gameplay_Platform/HealthPipeline.md)
- [health_adjustment_modifier_stack](../health_adjustment_modifier_stack/README.md)
