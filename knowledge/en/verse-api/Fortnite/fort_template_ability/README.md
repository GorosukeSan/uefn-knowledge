# fort_template_ability

> Summary: An ability you build by listing what happens at which second. Combine parts for speed, healing, particles, projectiles and so on.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
You get a timed ability without subclassing [ability](../../UnrealEngine/ability/README.md) and writing the effect entity yourself. It suits things like running faster for five seconds, firing a shot after 0.3 seconds, or keeping particles on a hand.

These parts go into `AbilityElements`.

| Goal | One moment (point) | A stretch of time (span) |
| --- | --- | --- |
| Change maximum health, speed, etc. | [attribute_modifier_point](../fort_ability_attribute_modifier_point/README.md) | [attribute_modifier_span](../fort_ability_attribute_modifier_span/README.md) |
| Damage or heal | [damage_point](../fort_ability_damage_point/README.md), [heal_point](../fort_ability_heal_point/README.md) | |
| Particles | [particle_system_element_point](../fort_ability_particle_system_element_point/README.md) | [particle_system_element_span](../fort_ability_particle_system_element_span/README.md) |
| Sound | [sound_element_point](../fort_ability_sound_element_point/README.md) | [sound_element_span](../fort_ability_sound_element_span/README.md) |
| Animation | | [animation_element_span](../fort_ability_animation_element_span/README.md) |
| Fire a projectile | [projectile_point](../fort_ability_projectile_point/README.md) | |
| Status effects | [burn_point](../fort_ability_status_effect_burn_point/README.md), [removal_point](../fort_ability_status_effect_removal_point/README.md) | |
| Run your own code | [fort_ability_point](../fort_ability_point/README.md) | [fort_ability_span](../fort_ability_span/README.md) |

## How to use it
Pressing the button makes the player faster for five seconds, with particles that follow along.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Abilities }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Abilities }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

speed_boost_device := class(creative_device):

    @editable
    Button:button_device = button_device{}

    @editable
    Particle:?particle_system = false

    @editable
    BoostSeconds:float = 5.0

    # Speed multiplier
    @editable
    SpeedScale:float = 1.5

    OnBegin<override>()<suspends>:void =
        Subscription := Button.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            Subscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        if (Body := Agent.GetFortCharacter[].GetEntity[]):
            Boost(Body)

    Boost(Body:entity):void =
        Faster := fort_ability_attribute_modifier_span:
            AttributeModifiers := array:
                fort_attribute_modifier:
                    Attribute := fort_ability_attribute.Speed
                    Modifier := fort_ability_attribute_modifier.Multiply
                    Value := SpeedScale
            ApplyToInstigator := true
            BeginTime := 0.0
            EndTime := BoostSeconds
        Ability := fort_template_ability{}
        set Ability.AbilityElements = array{Faster}
        if (Asset := Particle?):
            Glow := fort_ability_particle_system_element_span:
                ParticleSystem := Asset
                ParticleAttachment := fort_ability_attach_socket.Chest
                BeginTime := 0.0
                EndTime := BoostSeconds
            set Ability.AbilityElements += array{Glow}
        # Who used it
        Context := ability_context{}
        set Context.Instigator = option{Body}
        Used := Ability.Use(Body, Context)
        if (not Used?):
            Print("Could not use it")
```

Pass the character's entity to `Use`, not the player. With the player's entity the particles appeared, but `BeginUseEvent` never arrived (v44.10).

To stop early, call `Effect.AbilityComponent.Cancel[ability_ended{}]` on the effect `Use` returned. `Cancel` finishes all the ending work before it returns.

When you add parts that act on targets, such as damage and healing, set `TargetQuery` too. See [heal_point](../fort_ability_heal_point/README.md) for healing and [damage_point](../fort_ability_damage_point/README.md) for an attack.

## Behavior and notes
When `AbilityElements` is empty, `CanUse` succeeds but `Use` returns `false` (v44.00). If nothing happens, check that it has contents first.

A part with `EndTime := Inf` finishes right away. To keep something going, set a long time such as `100000.0` and stop it with `Cancel`.

It does not move to the new body after an elimination and respawn. It ends about six seconds later, when the old body disappears, so call `Use` again after each respawn (v44.10).

This type cannot be passed to `AddItemAbility`, which ties abilities to items. To make it work only while an item is held, call `Use` and `Cancel` from the `ChangeEquippedEvent` of `item_component`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_template_ability<native><public> := class(ability(ability_context, fort_template_ability_effect)):
    var ActiveEffects<override>:[]fort_template_ability_effect = external {}

    MakeContext<override>()<transacts>:ability_context = external {}

    MakeAbility<override>()<transacts>:fort_template_ability_effect = external {}

    @editable {}
    var InputTrigger<native><public>:?input_action(logic) = external {}

    @editable {}
    var TargetQuery<native><public>:?ability_target_query = external {}

    @editable {}
    var AbilityElements<native><public>:[](/Verse.org:)Timeline.timeline_element = external {}

    var SpecHandle<native><public>:fort_ability_spec_handle = external {}

    OnRep_SpecHandle<native><public>():void
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `AbilityElements` | `[](/Verse.org:)Timeline.timeline_element` | What happens over time. Points and spans can be mixed. |
| `TargetQuery` | `?ability_target_query` | How targets are chosen. Set a [reticle](../fort_reticle_ability_target_query/README.md) or [wedge](../fort_wedge_ability_target_query/README.md) query, or `fort_self_ability_target_query{}` for the user. |
| `InputTrigger` | `?input_action(logic)` | The input tied to the ability. Leave it empty to use the ability through `Use`. |
| `ActiveEffects` | `[]fort_template_ability_effect` | Effects running now. For a 0.5-second ability it was 1 right after use and 0 once it ended (v44.00). |
| `SpecHandle` | `fort_ability_spec_handle` | Used internally. Leave it alone. |

## Functions
| Function | Description |
| --- | --- |
| `MakeContext` | Creates the [ability_context](../../UnrealEngine/ability_context/README.md) to pass to `Use`. |
| `MakeAbility` | Creates one [fort_template_ability_effect](../fort_template_ability_effect/README.md) per use. `Use` calls it for you. |
| `OnRep_SpecHandle` | Internal. Do not call it. |

## Related
- [Particles on body parts](../../../uefn/02_SceneGraphDesign/AbilityParticles.md)
- [Ability effects](../../../uefn/02_SceneGraphDesign/AbilityEffects.md)
