# Switch a blinking light to a danger signal

> Summary: Use this when a light normally blinks slowly and should blink fast only during an alarm. Stopping it restores the original brightness.
> Applies to: UEFN v44.10

## Problem / Background
If you stop a blinking loop at the wrong moment, the light stays dim. And if the loop checks for a change by itself, the switch waits until the current pause is over.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

# Light modes. They never hold at the same time, so use one enum
light_mode<public> := enum:
    # Stays on
    Steady
    # Blinks slowly
    Blinking
    # Blinks fast to signal danger
    Warning

# Attach to the same entity as sphere_light_component
blinking_light_component<public> := class<final_super>(component):
    # Starting mode. Use SetMode to change it
    @editable
    var<private> Mode<public>:light_mode = light_mode.Blinking

    # Bright time and dim time of the slow blink (seconds)
    @editable
    BlinkSeconds:float = 1.0

    # Bright time and dim time of the fast blink (seconds)
    @editable
    WarningSeconds:float = 0.2

    # Brightness when dim, multiplied by the original
    @editable
    DimRate:float = 0.1

    ModeChanged<private>:event() = event(){}

    # Call this from outside to switch
    SetMode<public>(NewMode:light_mode):void =
        if (NewMode <> Mode):
            set Mode = NewMode
            ModeChanged.Signal()

    OnSimulate<override>()<suspends>:void =
        if (Light := Entity.GetComponent[sphere_light_component]):
            loop:
                # When the mode changes, cancel the current blink and choose again
                race:
                    RunMode(Light)
                    ModeChanged.Await()
        else:
            Print("blinking_light: sphere_light_component is missing")

    RunMode(Light:sphere_light_component)<suspends>:void =
        case (Mode):
            light_mode.Steady => Sleep(Inf)
            light_mode.Blinking => Blink(Light, BlinkSeconds)
            light_mode.Warning => Blink(Light, WarningSeconds)

    # Blinks until canceled. Restores the brightness wherever it stops
    Blink(Light:sphere_light_component, Seconds:float)<suspends>:void =
        Normal := Light.Intensity
        HalfCycle := Max(Seconds, 0.17)
        defer:
            set Light.Intensity = Normal
        loop:
            set Light.Intensity = Normal * DimRate
            Sleep(HalfCycle)
            set Light.Intensity = Normal
            Sleep(HalfCycle)

# Example caller. Attach to the parent of the lights together with an interactable component
alarm_switch_component<public> := class<final_super>(component):
    # Seconds the warning lasts
    @editable
    AlarmSeconds:float = 5.0

    OnSimulate<override>()<suspends>:void =
        if (Interactable := Entity.GetComponent[interactable_component]):
            loop:
                Interactable.SucceededEvent.Await()
                SetLights(light_mode.Warning)
                defer:
                    SetLights(light_mode.Blinking)
                Sleep(AlarmSeconds)

    # Switch every light on this entity and below it
    SetLights(NewMode:light_mode):void =
        for (Light : Entity.FindDescendantComponents(blinking_light_component)):
            Light.SetMode(NewMode)
```

### How it flows
1. `blinking_light_component` starts the blinking that matches the current `Mode`.
2. When something calls `SetMode`, it writes `Mode` and signals `ModeChanged`.
3. The running blink is canceled and the brightness is restored.
4. It goes back to step 1 with the new `Mode`.

`alarm_switch_component` is an example caller. When someone interacts with it, it sets every light below it to `Warning`, and back to `Blinking` after `AlarmSeconds`. The light only knows how to shine and the switch only knows when to change it, so you can replace the caller with a trigger or a boss entrance.

### Explanation
#### Keep the mode in one enum
```verse
light_mode<public> := enum:
    # Stays on
    Steady
    # Blinks slowly
    Blinking
    # Blinks fast to signal danger
    Warning
```
With separate `logic` values for "blinking" and "warning", you would have to decide what happens when both are true. An enum always holds exactly one state. The `case` in `RunMode` lists every value without `_`, so if you add a state and forget its branch, the compiler tells you.

#### Write the value first, then signal
```verse
        if (NewMode <> Mode):
            set Mode = NewMode
            ModeChanged.Signal()
```
A `Signal` is lost when nobody is waiting ([event semantics](../01_VerseLanguage/EventAndTaskSemantics.md)). Because `Mode` is written first, a call made before `OnSimulate` starts still takes effect: `OnSimulate` reads the new `Mode` when it begins.

Setting the same mode does nothing, so asking for `Warning` again during a warning does not restart the blink.

`Mode` is `var<private>`, so others can read it but not write it. `SetMode` is the only way to change it, and the signal cannot be forgotten.

#### Race the blink against the change signal
```verse
            loop:
                # When the mode changes, cancel the current blink and choose again
                race:
                    RunMode(Light)
                    ModeChanged.Await()
```
The blink never finishes by itself, so the signal always wins and the losing blink is canceled. `Sleep(Inf)` for `Steady` has the same role: it does nothing until it is canceled.

If the blink checked for a change on each pass, it would not switch until its `Sleep` ended. With `race` it switches even in the middle of a wait.

#### Restore the brightness with defer
```verse
        Normal := Light.Intensity
        HalfCycle := Max(Seconds, 0.17)
        defer:
            set Light.Intensity = Normal
```
It remembers the value before changing it and restores it in `defer`. The light is not left dim when it is canceled in a dark moment or when the component is removed. The restore finishes before the next `Blink` starts, so the next `Light.Intensity` it reads is the original brightness again.

The `defer` and the `race` are in different functions on purpose. In a session without Verse VM, a `defer` in the same function as the `race` does not run when it is stopped from outside ([Centralizing cleanup with defer](../01_VerseLanguage/DeferCleanup.md)).

#### At most three flashes per second
The official Game Examples page has a rule that no element should flash more than three times per second (section 4 of [Choosing among template islands and Feature Examples, and the flashing rules](../04_Gameplay_Platform/FeatureExamplesAndTemplates.md)). Keeping both the bright and the dim time at 0.17 seconds or longer stays within three per second. `Max` sets that lower limit so the rule holds whatever value is typed into the `@editable`.

The limit has a second purpose: `Sleep` with a negative value returns without waiting, so the `loop` would never pause.

### How to place it
1. Create an empty entity and add `alarm_switch_component`, `basic_interactable_component`, and a `mesh_component` for the object to interact with.
2. Under it, place light entities with `sphere_light_component` and `blinking_light_component`. You can place as many as you like.
3. Set `Intensity` on `sphere_light_component` to the brightness when lit.
4. Set the starting state in `Mode`, then `BlinkSeconds`, `WarningSeconds` and `DimRate`.

If you do not need the switch, the lights from step 2 blink on their own.

### Variations
#### Turn red only during a warning
Add `using { /Verse.org/Colors }` and change the `Warning` line in `RunMode` to `BlinkRed(Light)`.

```verse
    BlinkRed(Light:sphere_light_component)<suspends>:void =
        NormalColor := Light.ColorFilter
        defer:
            set Light.ColorFilter = NormalColor
        set Light.ColorFilter = NamedColors.Red
        Blink(Light, WarningSeconds)
```
The `defer` in `BlinkRed` restores the color and the one in `Blink` restores the brightness. Each function restores what it changed, so nothing is forgotten when you combine them.

#### Use a spot light or any other kind of light
`Intensity` is not on `light_component`; the subclasses such as `sphere_light_component` have it. For spot lights only, change the type to `spot_light_component`. For any kind of light, change the type to `light_component` and turn it on and off instead of changing the brightness.

```verse
    Blink(Light:light_component, Seconds:float)<suspends>:void =
        HalfCycle := Max(Seconds, 0.17)
        defer:
            Light.Enable()
        loop:
            Light.Disable()
            Sleep(HalfCycle)
            Light.Enable()
            Sleep(HalfCycle)
```
`DimRate` is not used in this form; the light goes fully off.

#### Keep it steady in normal times
Set `Mode` on the lights to `Steady`, and also change the value `alarm_switch_component` restores to `light_mode.Steady`.

## Anti-patterns
- Expecting a second press during the alarm to count: nothing is waiting for `SucceededEvent` during the `Sleep`, so it is ignored.
- Writing `Intensity` from another component while `Blink` runs: the next bright or dim step overwrites it. Write it during `Steady` instead.
- Trying to change the light per player: lights are shared by everyone ([Lighting, Exposure and Per-Quality Switching](../03_UI_Presentation/LightingAndNonLumen.md)).

Nothing is kept per player, so joining, leaving and respawning need no handling. When the simulation ends, `OnSimulate` is canceled and the `defer` restores the brightness.

## Related
- [Cleanup with defer](../01_VerseLanguage/DeferCleanup.md)
- [light_component](../../verse-api/Verse/light_component/README.md)
- [A flickering flashlight](../03_UI_Presentation/DarknessAndFlashlight.md)
- [Switch cleanly between waiting, playing and results](StateMachine.md)
