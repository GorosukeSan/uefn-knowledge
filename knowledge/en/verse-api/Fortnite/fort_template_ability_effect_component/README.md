# fort_template_ability_effect_component

> Summary: The component that runs the parts of a [fort_template_ability](../fort_template_ability/README.md) on time. The effect entity has it from the start.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Usually you only call `Cancel` on it through the effect's `AbilityComponent`. `OnBeginUse` and `OnEndUse` are `<final>`, so they cannot be overridden. To run your own code at a set time, add a [fort_ability_point](../fort_ability_point/README.md) or [fort_ability_span](../fort_ability_span/README.md) to the parts.

## Behavior and notes
You can override `CanCancel` and `OnReceive`. Making `CanCancel` fail refuses the cancellation. In an ability with a subclass attached, `SendDown` called `OnReceive` and `Cancel` called `CanCancel` (v44.00).

If you add a subclass without removing the original component, the original is still the one used. See [ability_effect](../../UnrealEngine/ability_effect/README.md) for how to replace it.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_template_ability_effect_component<native><public> := class(ability_effect_component):
    OnBeginUse<override><native><final>()<transacts>:void

    OnEndUse<override><native><final>(Reason:?cancel_reason)<transacts>:void

    CanCancel<override>(Reason:cancel_reason)<transacts><decides>:void = external {}

    @available {MinUploadedAtFNVersion := 4400}
    OnReceive<override>(SceneEvent:scene_event):logic = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Functions
| Function | Description |
| --- | --- |
| `OnBeginUse` | Called by the engine when use begins. |
| `OnEndUse` | Called by the engine when use ends. |
| `CanCancel` | Succeed to allow the cancellation. |
| `OnReceive` | Receives scene events that reach the effect entity. |
