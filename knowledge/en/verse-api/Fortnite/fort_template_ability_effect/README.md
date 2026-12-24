# fort_template_ability_effect

> Summary: The effect entity created each time a [fort_template_ability](../fort_template_ability/README.md) is used. `Use` returns it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Keep it so you can stop the ability early or wait for it to end. You do not create it yourself.

```verse
Used := Ability.Use(Body, Context)
if (Effect := Used?):
    Sleep(2.0)
    # Cuts it short after two seconds. Fails if it has already ended
    if (Effect.AbilityComponent.Cancel[ability_ended{}]):
        Print("Stopped")
```

`AbilityComponent` holds a [fort_template_ability_effect_component](../fort_template_ability_effect_component/README.md). Everything else works like the base [ability_effect](../../UnrealEngine/ability_effect/README.md).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
# Prefab to provide a central location for handling desired ability and gameplay logic.
fort_template_ability_effect<native><public> := class<concrete>(ability_effect):
    AbilityComponent<override>:ability_effect_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)
