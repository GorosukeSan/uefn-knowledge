# Replacing devices with Scene Graph and Verse

> Summary: Which devices (button, barrier, vanishing floor, timer and so on) can be rebuilt with entities and components alone.
> Applies to: UEFN v44.10 | Confidence: Verified (most table rows were checked once each; the sample below itself is type-checked only)

## Problem / Background
You want gameplay pieces as entities and components instead of placed devices, but it is not obvious which ones can be replaced.

## Solution

### Sample
(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Message shown on the interaction prompt
DropPrompt<localizes>:message = "Drop the floor"

# A floor that vanishes when you press it and comes back later
vanishing_floor_component<public> := class<final_super>(component):

    # Seconds between the press and the floor vanishing
    @editable
    WarningSeconds:float = 1.0

    # Seconds the floor stays vanished
    @editable
    HiddenSeconds:float = 3.0

    var Presses:?cancelable = false
    Pressed:event() = event(){}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Button := Entity.GetComponent[basic_interactable_component]):
            set Button.CanInteractMessage = DropPrompt
            set Presses = option{Button.SucceededEvent.Subscribe(OnPressed)}

    OnSimulate<override>()<suspends>:void =
        loop:
            Pressed.Await()
            Sleep(WarningSeconds)
            SetPresent(false)
            Sleep(HiddenSeconds)
            SetPresent(true)

    OnEndSimulation<override>():void =
        if (Subscription := Presses?):
            Subscription.Cancel()
        set Presses = false
        # Put the floor back even if this ends while it is hidden
        SetPresent(true)
        (super:)OnEndSimulation()

    OnPressed(Agent:agent):void =
        Pressed.Signal()

    SetPresent(Present:logic):void =
        for (Part : Entity.GetComponents(), Mesh := mesh_component[Part]):
            set Mesh.Visible = Present
            # Queryable decides whether people can stand on it
            set Mesh.Queryable = Present
```

Interacting with the floor makes it vanish one second later and return three seconds after that. One entity does the job of a button, a timer and a disappearing floor.

The key is `Queryable`. It, not `Collidable`, decides whether people can stand on the floor, so `Collidable = false` alone does not drop anyone. The visuals are hidden separately with `Visible`.

### How to place it
1. Create the floor entity and give it a mesh (such as a cube).
2. Add `basic_interactable_component` to the same entity.
3. Add vanishing_floor_component and set WarningSeconds and HiddenSeconds.

### Replacement table
Measured with a cube placed high in the air and one player.

| Device | Replaceable | How, and the result |
|---|---|---|
| Moving floor, elevator | Yes | cube plus `keyframed_movement_component`. Moving 600 cm forward and up, the player stayed on it |
| Same, with a Verse loop | Yes | `SetGlobalTransform` every frame. The player moved the same distance |
| Instantly relocating floor | Yes | One `SetGlobalTransform`. A 20 m move carried the rider 20 m |
| Barrier, invisible floor | Yes | With `Visible = false` you can still stand on it, and it pushes as a wall |
| Trapdoor, vanishing floor | Yes | `Disable()` or `Queryable = false`. Fell 13 m in one second |
| Pushing wall | Yes | Moving a cube 400 cm pushed the player 207 cm |
| Volume enter and exit | Yes | `EntityEnteredEvent` and `EntityExitedEvent`. A cube pushes people out, though |
| Who is inside now | Yes | `FindOverlapHits` |
| Button | Yes | `basic_interactable_component`. After `Disable()`, `CanInteract` fails |
| Timer | Yes | Five `Sleep(1.0)` calls took 5.009 seconds |
| Health and shield changes | Yes | `SetMaxHealth`, `SetHealth`, `SetShield`, `Damage` |
| Team change | Yes | `AddToTeam` |
| What the player looks at | Yes | `FindSweepHits` from the view |
| NPC spawner | Yes (cannot publish) | Add `guard_template{}` and `NavigateTo`. The template is `@experimental` ([StandardEntities](../02_SceneGraphDesign/StandardEntities.md)) |
| Item granter | Yes | Create a standard item and `AddItem` |
| Bounce pad | Partly | Raising a floor 400 cm in 0.3 seconds sent the player up to 450 cm |
| Launch by velocity | No | On an island with physics disabled, `SetLinearVelocity` and `ApplyLinearImpulse` do nothing |
| Chair | No | `Occupy` on `occupancy_component` succeeds but the player does not move there |

### Variations

#### Move the floor instead of hiding it
```verse
# fragment
Current := Entity.GetGlobalTransform()
NewTransform := transform:
    Translation := Current.Translation + vector3{Forward := 2000.0}
    Rotation := Current.Rotation
    Scale := Current.Scale
Entity.SetGlobalTransform(NewTransform)
```
Riders are carried along. No chair or parenting is needed.

#### Heal the player
```verse
# fragment
if (Character := Player.GetFortCharacter[]):
    Character.SetMaxHealth(200.0)
    Character.SetHealth(150.0)
    Character.SetShield(50.0)
```
`SetHealth` below 1 becomes 1 and does not eliminate. Use `Damage` to eliminate.

## Anti-patterns
- Using the standard cube as a volume: even with `Collidable = false`, people are pushed out right after entering. Use a mesh with an overlap collision profile, or `FindOverlapHits` ([area detection](../02_SceneGraphDesign/VolumeZoneDesign.md), [MeshCollision](../02_SceneGraphDesign/MeshCollision.md)).
- Expecting a seat: you can only match the position every frame or freeze the player with `PutInStasis`, with no sitting pose.
- Rebuilding sitting visuals, matchmaking, island settings or fine weapon tuning in Verse: no equivalent API was found (as of v44.10), so use devices.
- For launching, `movement_modulator_device`'s `Impulse` or enabling island physics are other options. Neither was checked in UEFN yet.

## What was checked
- Type-checked (v44.10): the sample and fragments.
- Verified in game two ways (v44.10): `Queryable` decides floor collision, moving floors, velocity launch not working, the chair not carrying the player.
- Checked one way only: the other table rows.
- Unverified: the sample at runtime, the button prompt and long press, two or more players, how smooth moving floors look.

## Related
- [Area detection (Volume / zone)](../02_SceneGraphDesign/VolumeZoneDesign.md)
- [MeshCollision](../02_SceneGraphDesign/MeshCollision.md)
- [StandardEntities](../02_SceneGraphDesign/StandardEntities.md)
