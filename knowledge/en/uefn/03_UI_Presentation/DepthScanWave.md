# A scan wave that runs along floors and walls (a depth-reading sphere film)

> Summary: To show a ring of light spreading along the shape of floors and walls (scan, sonar, shockwave) with position, growth and audience decided from Verse, expand a translucent sphere that reads depth instead of using post process (PP). As of v44.00 there is no way to pass the center position from Verse to a PP material.
> Applies to: UEFN v44.00 | Confidence: Partially verified (editor captures; the Verse side only up to a successful build; motion, look and cost were not checked in a live session)

## Problem / Background
- The look alone can be made with a post process material, but the v44.00 digest has no way to pass the center coordinates from Verse to a PP material (nor an API to write an MPC from Verse). `post_process_device` can blend per player but cannot pass a position.
- Putting the formula into floor and wall materials means replacing every material in the level.

## Solution

### 1. Expand a translucent depth-reading sphere per player
- Place an inward-facing sphere mesh (radius 100 cm) at the center and scale it up. Material: Translucent, Unlit, `disable_depth_test = true`, one-sided.
- With only inner faces, each pixel covered by the sphere is shaded exactly once whether the camera is inside or outside.
- In the material, reconstruct the world position of the surface behind the pixel from depth.
  - `view direction D = -CameraVectorWS`, `camera forward F = Transform(View->World, (0,0,1))`
  - `P = WorldPosition + D * (SceneDepth - PixelDepth) / dot(D, F)`
- Unlike reconstruction by division from `CameraPositionWS`, this form does not break under orthographic projection (the orthographic look is Unverified).
- Turn off collision and queries on the mesh (`Collidable = false`, `Queryable = false`).

### 2. Read the wave radius from the sphere's scale; pass no time
- Radius `R = length(Transform(Local->World, (97,0,0)))`. This transform includes scale. The sphere is a polygon, so use 97, slightly inside 100, as the wave front to avoid gaps at face corners.
- Drive the scaling with a oneshot `keyframed_movement_component`. Verse only decides start and end, with no per-frame material writes.
- The delta Scale is **additive**: enter `end scale - start scale`. Use `linear_easing_function` for constant speed.

```verse
# fragment: Film is the inward sphere mesh component, Wave a new entity, Owner an entity in the scene
Motion := keyframed_movement_component{Entity := Wave}
Wave.AddComponents(array{Film, Motion})
Wave.SetPresentableToPlayers(option{array{Viewer}})   # decide the audience before adding to the scene
Owner.AddEntities(array{Wave})
Wave.SetGlobalTransform(StartPose)                    # place at the center with scale StartScale
Spread := keyframed_movement_delta:
    Transform := Growth                               # Scale = unit * (EndScale - StartScale)
    Duration := Range / Speed
    Easing := linear_easing_function{}
Motion.SetKeyframes(array{Spread}, oneshot_keyframed_movement_playback_mode{})
Motion.Play()
```

### 3. Building the pattern
- `behind = R - length(P - center)`. Values of 0 or more are where the wave has passed.
- Front line: `saturate(1 - behind/90)^2`. Tail: `saturate(1 - behind/1400)^2`. Multiply both by `saturate(behind/8)` so nothing leaks outward.
- Surface orientation: `N = normalize(cross(ddx P, ddy P))`. Where `|N.z|` is large (floors) draw evenly spaced rings around the center and a 1 m grid; where it is small (walls) draw height lines.
- Use `max(2.5, SceneDepth * 0.0016)` as the line width to reduce shimmer at distance.
- Fade by `1 - (R/max)^3` toward the maximum radius. Cut out the area right in front of the camera (60-120 cm) so it does not cover hands or weapons.
- In this form the pixel shader is 247 instructions (v44.00 editor statistics).

### 4. Time the effects on found objects with the same speed
- For each target, wait `distance / wave speed` before lighting its see-through highlight or UI dot, measuring from the same center as the wave (the feet).
- The next scan may start while waiting. Keep a scan number and do nothing if it no longer matches.

#### Example: expand the sphere and signal when it arrives

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

# Only how to build the film mesh is left to the subclass
scan_wave_component := class<abstract><final_super>(component):
    @editable
    StartScale:float = 0.5

    @editable
    EndScale:float = 30.0

    @editable
    Speed:float = 1500.0

    var ScanNumber:int = 0

    MakeFilm<protected>(Owner:entity):mesh_component

    Scan(Viewer:player):void =
        set ScanNumber += 1
        spawn{RunWave(Viewer)}

    RunWave<private>(Viewer:player)<suspends>:void =
        Center := Entity.GetGlobalTransform().Translation
        Wave := entity{}
        Motion := keyframed_movement_component{Entity := Wave}
        Film := MakeFilm(Wave)
        set Film.Collidable = false
        set Film.Queryable = false
        Wave.AddComponents(array{Film, Motion})
        Wave.SetPresentableToPlayers(option{array{Viewer}})
        Entity.AddEntities(array{Wave})
        defer:
            Wave.RemoveFromParent()
        StartPose := transform:
            Translation := Center
            Scale := vector3{Forward := StartScale, Left := StartScale, Up := StartScale}
        Wave.SetGlobalTransform(StartPose)
        Difference := EndScale - StartScale
        # The sphere has a 100 cm radius, so the travel distance is scale difference x 100
        Duration := Difference * 100.0 / Speed
        Spread := keyframed_movement_delta:
            Transform := transform:
                Scale := vector3{Forward := Difference, Left := Difference, Up := Difference}
            Duration := Duration
            Easing := linear_easing_function{}
        Motion.SetKeyframes(array{Spread}, oneshot_keyframed_movement_playback_mode{})
        Motion.Play()
        Sleep(Duration)

    # Signal around when the wave arrives. Do nothing if it is out of reach or the next scan has started
    RevealWhenReached(Target:entity)<suspends>:void =
        Started := ScanNumber
        Center := Entity.GetGlobalTransform().Translation
        TargetDistance := Distance(Center, Target.GetGlobalTransform().Translation)
        if (TargetDistance <= EndScale * 100.0):
            Sleep(Max(0.0, TargetDistance - StartScale * 100.0) / Speed)
            if (Started = ScanNumber):
                Print("found")
```

The sphere mesh is a generated class, so write `MakeFilm` in a subclass (in the form `SM_X{Entity := Owner}`). Emit the wave with `Scan`, and call `spawn{RevealWhenReached(Target)}` for each object to be found. The film passes over players as it grows, so its collision and queries are turned off. Set up the material as in 1 and 2; behavior in a live session has not been confirmed.

## Anti-patterns
- Using an outward-facing sphere (the wave vanishes when the camera goes inside).
- Writing the radius to the material from Verse every frame.
- Restricting the audience after `AddEntities` (it may flash for everyone).

## Related
- [PostProcessAndScreenEffects](PostProcessAndScreenEffects.md)
- [MaterialParametersFromVerse](MaterialParametersFromVerse.md)
- [02_SceneGraphDesign/RuntimeEntityConstruction](../02_SceneGraphDesign/RuntimeEntityConstruction.md)
