# fort_slide_component

> Summary: The component for sliding: its top speed, and whether a slide damages enemies.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## When to use it
Use it to let players race down an icy slope, or to forbid sliding.

## How to use it
(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# On entering an icy slope. Body is the character's entity
StartIceSlope<public>(Body:entity):void =
    if (Slide := Body.GetComponent[fort_slide_component]):
        Slide.SetMaxSlideSpeed(2500.0)
        # It is a race, so slides do not kick others
        Slide.SetSlideKick(false)
```

To undo it at the end of the slope, read and keep `MaxSlideSpeed` and `SlideKick` before changing them ([a sample that changes a value only inside an area](../../../uefn/06_Samples/SpeedZone.md)).

This sets only the top speed. How fast a player actually gets depends on the slope and the speed at the start of the slide. Start sounds and other effects on `EnterSlideEvent` and stop them on `ExitSlideEvent`.

## Behavior and notes
- If `MaxSlideSpeed` is at or below the minimum speed needed to slide (400 by default, according to the digest), the character cannot slide at all. Do not go that low when you only want slower slides. To forbid sliding, `Disable` states the intent better.
- The standard is a top speed of 1200 with the kick on (v44.00). A respawn returns to that ([how to reapply](../fort_locomotion_component/README.md)).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating a momentum-preserving slide with optional slide-kick functionality
fort_slide_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum speed the character can reach while sliding, in cm/s. At or below the minimum slide speed (400 by default), the character cannot slide.
    var<private> MaxSlideSpeed<native><public>:float = external {}

    SetMaxSlideSpeed<native><public>(NewMaxSlideSpeed:float)<transacts>:void

    @editable {}
    # If true, the character's slide impacts enemies, performing Slide Kick damage.
    var<private> SlideKick<native><public>:logic = external {}

    SetSlideKick<native><public>(NewSlideKick:logic)<transacts>:void

    EnterSlideEvent<native><public>:listenable(entity) = external {}

    ExitSlideEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `MaxSlideSpeed` `@editable` | `float` | Top sliding speed (cm/s, standard 1200). |
| `SlideKick` `@editable` | `logic` | Whether a slide damages enemies it hits (standard `true`). |
| `EnterSlideEvent` | `listenable(entity)` | Signaled when a slide starts. |
| `ExitSlideEvent` | `listenable(entity)` | Signaled when a slide ends. |

## Functions
| Function | Description |
| --- | --- |
| `SetMaxSlideSpeed` | Sets the top sliding speed (0 to 10000). |
| `SetSlideKick` | Sets whether slides damage enemies. |
| `Enable` / `Disable` | Allows or forbids sliding. |
| `IsEnabled` | Succeeds while sliding is allowed. |

## Related
- [fort_sprint_component](../fort_sprint_component/README.md)
- [learn: adjusting slides](https://learn.gorosuke.net/en/component-docs/character/fort-slide-component/)
