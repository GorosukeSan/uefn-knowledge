# A floor that vanishes and comes back

> Summary: A sample for platforms that disappear and return on a cycle, blinking before they vanish.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background

You want a floor that disappears and returns on a cycle and warns players before it goes.

## Solution

### Sample
(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

# A floor that vanishes and comes back. Put it on the floor entity
timed_platform_component<public> := class<final_super>(component):
    # Delay before the first cycle. Stagger it per floor
    @editable
    StartDelay<public>:float = 0.0

    # Seconds the floor stays solid
    @editable
    SolidSeconds<public>:float = 3.0

    # Seconds of blinking before it vanishes
    @editable
    WarningSeconds<public>:float = 1.0

    # Seconds the floor is gone
    @editable
    GoneSeconds<public>:float = 2.0

    BlinkSeconds:float = 0.2
    MinSeconds:float = 0.1

    OnSimulate<override>()<suspends>:void =
        defer:
            SetSolid(true)
        Sleep(StartDelay)
        loop:
            SetSolid(true)
            Sleep(Max(SolidSeconds, MinSeconds))
            Blink()
            SetSolid(false)
            Sleep(Max(GoneSeconds, MinSeconds))

    # Blinks the visuals only; collision stays
    Blink()<suspends>:void =
        var Elapsed:float = 0.0
        var Shown:logic = true
        loop:
            if (Elapsed >= WarningSeconds):
                break
            set Shown = if (Shown?) then false else true
            for (Item : Entity.GetComponents(), Mesh := mesh_component[Item]):
                set Mesh.Visible = Shown
            Sleep(BlinkSeconds)
            set Elapsed += BlinkSeconds

    SetSolid(Solid:logic):void =
        for (Item : Entity.GetComponents(), Mesh := mesh_component[Item]):
            set Mesh.Visible = Solid
            set Mesh.Collidable = Solid
            set Mesh.Queryable = Solid
```


### How it flows
1. Wait `StartDelay` once at the start.
2. Repeat solid, blink and gone in a `loop`.
3. If stopped midway, `defer` puts the floor back to solid.

The cycle lives in `OnSimulate`, and the switching lives in `SetSolid` and `Blink`. Reading `OnSimulate` top to bottom shows one cycle, and a different cycle such as "crumble when stepped on" can reuse the same switching functions.

### Explanation
#### Write the cycle top to bottom, not as events
```verse
# fragment
        loop:
            SetSolid(true)
            Sleep(Max(SolidSeconds, MinSeconds))
            Blink()
            SetSolid(false)
            Sleep(Max(GoneSeconds, MinSeconds))
```
No timer events or state variables are needed: with `Sleep` between steps, the line being executed is the current phase. `Blink` is also `<suspends>`, so a plain call does not move on until the blinking ends. Calling it with `spawn` would remove the floor mid-blink.

#### Register the cleanup before the first wait
```verse
# fragment
        defer:
            SetSolid(true)
        Sleep(StartDelay)
```
The `loop` never ends by itself, so restoring code written after it would never run. `defer` runs when the block is left. It is registered only when execution reaches it, so it goes before every `Sleep` ([defer](../../verse-language/defer.md)).

#### Offset once, outside the loop
`Sleep(StartDelay)` is before the loop, so only the first cycle is late and the interval stays the same afterward. Different values per floor make them vanish one after another.

#### Put a floor under the durations
```verse
# fragment
    BlinkSeconds:float = 0.2
    MinSeconds:float = 0.1
```
`Sleep` with a negative value returns at once without yielding. A negative duration typed in the editor could leave the `loop` spinning without ever waiting. `Max(SolidSeconds, MinSeconds)` makes sure time always advances ([Sleep values](../01_VerseLanguage/FrameTimingAndSleep.md)).

#### Blink the look only; remove the collision too when gone
```verse
# fragment
            set Shown = if (Shown?) then false else true
            for (Item : Entity.GetComponents(), Mesh := mesh_component[Item]):
                set Mesh.Visible = Shown
```
Blinking is a warning, so the floor stays standable. Turning collision off too would drop feet through it during the warning. The `for` condition narrows to meshes; other components get nothing and the loop moves on.

`SetSolid` writes all three values together. The caller passes only `true` or `false`, so no value is left unrestored.

#### Test the exit at the top of the loop
```verse
# fragment
        loop:
            if (Elapsed >= WarningSeconds):
                break
```
The number of turns is not known in advance, so this is `loop` with `break` rather than `for`. With the test at the top, a `WarningSeconds` of 0 leaves without blinking at all; at the bottom it would toggle and wait once even then. A floor with no warning needs only a 0 ([loop](../../verse-language/loop.md)).

#### Count the blink length by waits
```verse
# fragment
            Sleep(BlinkSeconds)
            set Elapsed += BlinkSeconds
```
`Elapsed` is the sum of requested seconds, not measured time. `Sleep` resumes on an update after the time has passed, so the blinking can run a little longer than `WarningSeconds`. That is enough for a steady number of blinks. To sync several floors or music precisely, measure with `GetSimulationElapsedTime`.

### How to place it
1. Add `timed_platform_component` to the floor entity (with a mesh).
2. Set `SolidSeconds`, `WarningSeconds` and `GoneSeconds`.
3. For a row of floors, stagger `StartDelay` so they vanish one after another.

### Variations

#### Crumble when stepped on

```verse
# fragment
# Waits until a character enters the child detection mesh
WaitForStep()<suspends>:void =
    for (Child : Entity.GetEntities(), Trigger := Child.GetComponent[mesh_component]):
        loop:
            Other := Trigger.EntityEnteredEvent.Await()
            # Ignore overlaps that are not characters, such as the floor
            if (Other.GetComponent[possessable_component].Agent?):
                return
    # Never crumble without a detection mesh
    Print("timed_platform: no detection mesh")
    Sleep(Inf)

Crumble()<suspends>:void =
    loop:
        SetSolid(true)
        WaitForStep()
        Blink()
        SetSolid(false)
        Sleep(Max(GoneSeconds, MinSeconds))
```

Put an overlap detection mesh in a child, slightly above the floor, and replace `Sleep(StartDelay)` and the `loop` in `OnSimulate` with a call to `Crumble()`. Keep the `defer`; without it, a floor stopped while gone does not come back.

#### Vanish one after another

No code change: give each floor a `StartDelay` of 0, 0.5, 1.0 and so on. Keep the total cycle time equal, or they drift apart.

## Anti-patterns

Removing the floor turns off `Visible`, `Collidable` and `Queryable`. On v44.10, `Collidable = false` alone still lets people stand on the invisible floor.

The floor mesh must be on the same entity as the component; child meshes do not vanish.

Timing is counted with `Sleep`, so floors may drift apart over a long session (not verified).

Checked: the sample and the variation fragments (merged into the sample) pass the type check on v44.10. Not verified: blinking and collision switching in UEFN, and whether a standing player falls.

## Related
- [VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md)
- [DeferCleanup](../01_VerseLanguage/DeferCleanup.md)
- [FallReset](FallReset.md)
- [MovingPlatform](MovingPlatform.md)
