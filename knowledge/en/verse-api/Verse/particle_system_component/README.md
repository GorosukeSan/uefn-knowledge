# particle_system_component

> Summary: Shows particles such as smoke or sparks at the entity's position. For each Niagara asset in your project, a component derived from this one is generated, and that is what you attach.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
In code you can get any of them with `GetComponent[particle_system_component]` and call `Play()` and `Stop()`. Get it by the asset's own type only when you want to change values the asset exposes, such as color or size.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Goes on an entity with an interactable_component and a particle system
confetti_component<public> := class<final_super>(component):
    @editable
    PlaySeconds:float = 2.0

    OnSimulate<override>()<suspends>:void =
        if:
            Interactable := Entity.GetComponent[interactable_component]
            Particles := Entity.GetComponent[particle_system_component]
        then:
            loop:
                Interactable.SucceededEvent.Await()
                Particles.Play()
                Sleep(PlaySeconds)
                Particles.Stop()
```

Smoke or a campfire that always runs needs no code. Set `AutoPlay` to `true` and it starts when it enters the scene.

## Behavior and notes
**Turn `AutoPlay` off for anything you `Play()` from code.** Otherwise it also plays when it enters the scene and when you call `Enable()`, and a one-time explosion may appear twice.

With a Niagara system that lays out several copies of the same shape, one of them sometimes stayed visible after `Stop()` alone. To make sure it disappears, call `Disable()` after `Stop()`, and `Enable()` before the next `Play()`.

No function tells you whether it is playing (v44.10). If you need to know, keep it in a variable where you call `Play()`. `IsEnabled[]` only reports whether it is enabled.

`Enabled` and `AutoPlay` are read-only from code. Switch with `Enable()` and `Disable()`.

When attached to a character's entity, it is known to stutter on other players' screens. For effects that follow a person, use the Visual Effect Powerup device ([rules for attaching effects](../../../uefn/03_UI_Presentation/NiagaraAndCharacterVFX.md)).

## Declaration
```verse
# Used to spawn a `particle_system` at the location of this entity. The `particle_system` will simulate while the `particle_system_component` is in the scene.
# 
# Dependencies:
# * `transform_component` on the entity positions the `particle_system`.
particle_system_component<native><public> := class<final_super><epic_internal>(component, enableable):
    # Enables the simulation and rendering of this `particle_system`.
    Enable<override><native>():void

    # Disables the simulation and rendering of this `particle_system`.
    Disable<override><native>():void

    # Succeeds if the component is enabled, fails if it’s disabled.
    IsEnabled<override><native>()<transacts><decides>:void

    @editable
    # Controls if the `particle_system_component` should start enabled.
    var<private> Enabled<native><public>:logic = external {}

    Play<native><public>()<predicts>:void

    Stop<native><public>()<predicts>:void

    @editable
    # Controls if the `particle_system_component` should play the simulation automatically when added to the scene, or when enabled from a disabled state.
    var<private> AutoPlay<native><public>:logic = external {}
```

## Fields
| Field | Description |
| --- | --- |
| `Enabled` `@editable` | Whether it is enabled. Read-only from code |
| `AutoPlay` `@editable` | Whether it plays by itself when it enters the scene or is enabled. Read-only from code |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables simulation and rendering |
| `Disable` | Disables simulation and rendering |
| `IsEnabled` | Succeeds if it is enabled |
| `Play` | Plays the particles |
| `Stop` | Stops playing |
