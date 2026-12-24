# fort_glide_component

> Summary: The component for gliding: its speeds, the height at which it opens, and reopening in midair.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## When to use it
Use it for a game about gliding from a tower to a target, or an island where players can reopen the glider in midair. Falling before the glider opens is in [fort_skydive_component](../fort_skydive_component/README.md).

## How to use it
This lets players glide even from a low tower and reopen the glider as often as they like.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# On entering the gliding course. Body is the character's entity
UseGlideCourse<public>(Body:entity):void =
    if (Glide := Body.GetComponent[fort_glide_component]):
        Glide.SetGliderRedeploy(true)
        Glide.SetMinimumDeployHeight(300.0)
        # Slow descent, fast travel
        Glide.SetTerminalVelocity(250.0)
        Glide.SetMaxLateralSpeed(2400.0)
```

To let players go farther, lower the descent speed (`TerminalVelocity`) or raise the horizontal speed (`MaxLateralSpeed`). A lower `LateralFriction` keeps sideways momentum, which makes it harder to stop on a target.

## Behavior and notes
- The glider opens only while skydiving is possible. If you disable [fort_skydive_component](../fort_skydive_component/README.md), gliding stops too.
- By default the glider cannot be reopened in midair. It does not open below 576 cm above the ground, and opens by itself on falling to 3500 cm (v44.00).
- `TerminalVelocity` is the downward speed as a positive number. Setting `-700.0` gave `0.0` in v44.00.
- A respawn returns to the standard ([how to reapply](../fort_locomotion_component/README.md)).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating a deployable glider providing steerable, speed-limited descent
fort_glide_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100.000000}}
    # Horizontal friction applied while gliding, damping lateral drift.
    var<private> LateralFriction<native><public>:float = external {}

    SetLateralFriction<native><public>(NewLateralFriction:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum horizontal speed while gliding, in cm/s.
    var<private> MaxLateralSpeed<native><public>:float = external {}

    SetMaxLateralSpeed<native><public>(NewMaxLateralSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum downward speed while gliding, in cm/s.
    var<private> TerminalVelocity<native><public>:float = external {}

    SetTerminalVelocity<native><public>(NewTerminalVelocity:float)<transacts>:void

    @editable {}
    # If true, the glider can be redeployed mid-air when the character is at a sufficient height.
    var<private> GliderRedeploy<native><public>:logic = external {}

    SetGliderRedeploy<native><public>(NewGliderRedeploy:logic)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100000.000000}}
    # Minimum height above the ground at which the glider can be deployed, in cm.
    var<private> MinimumDeployHeight<native><public>:float = external {}

    SetMinimumDeployHeight<native><public>(NewMinimumDeployHeight:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100000.000000}}
    # Height above the ground at which the glider deploys automatically, in cm.
    var<private> AutoDeployHeight<native><public>:float = external {}

    SetAutoDeployHeight<native><public>(NewAutoDeployHeight:float)<transacts>:void

    EnterGlideEvent<native><public>:listenable(entity) = external {}

    ExitGlideEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `TerminalVelocity` `@editable` | `float` | Top descent speed (cm/s, standard 500). |
| `MaxLateralSpeed` `@editable` | `float` | Top horizontal speed (cm/s, standard 1800). |
| `LateralFriction` `@editable` | `float` | Friction that damps sideways drift (1/s, standard 1.2). Higher values stop it sooner. |
| `GliderRedeploy` `@editable` | `logic` | Whether it can be reopened in midair (standard `false`). |
| `MinimumDeployHeight` `@editable` | `float` | Lowest height at which it opens (cm above the ground, standard 576). |
| `AutoDeployHeight` `@editable` | `float` | Height at which it opens by itself (cm above the ground, standard 3500). |
| `EnterGlideEvent` | `listenable(entity)` | Signaled when gliding starts. |
| `ExitGlideEvent` | `listenable(entity)` | Signaled when gliding ends. |

## Functions
| Function | Description |
| --- | --- |
| `SetTerminalVelocity` | Sets the top descent speed (0 to 10000). |
| `SetMaxLateralSpeed` | Sets the top horizontal speed (0 to 10000). |
| `SetLateralFriction` | Sets the sideways friction (0 to 100). |
| `SetGliderRedeploy` | Sets whether it can be reopened in midair. |
| `SetMinimumDeployHeight` | Sets the lowest height at which it opens (0 to 100000). |
| `SetAutoDeployHeight` | Sets the height at which it opens by itself (0 to 100000). |
| `Enable` / `Disable` | Allows or forbids gliding. |
| `IsEnabled` | Succeeds while gliding is allowed. |

## Related
- [fort_skydive_component](../fort_skydive_component/README.md)
- [learn: adjusting the glider](https://learn.gorosuke.net/en/component-docs/character/fort-glide-component/)
