# Eyes, ears, legs and brain for an NPC without npc_behavior

> Summary: Design of an NPC that patrols, spots, listens and chases using only Scene Graph entities, without `npc_behavior` or a spawner: how to split components, pitfalls of line-of-sight checks (`FindSweepHits`), how to pass sounds, and how states change.
> Applies to: UEFN v44.00

## Problem / Background
- Any mesh can be an enemy and you define the detection rules, but movement, paths and collision are all your own.
- Line-of-sight checks easily count your own body or the target's body as a "wall", so nothing is ever found.

## Solution

### 1. One component per role; only the brain decides the destination
| Component | Holds | Does not decide |
|---|---|---|
| Brain | State (one enum) and destination | How to walk, how it looks |
| Legs | Step, arrive, go around, face | Where to go |
| Eyes | Targets in view; spotted / lost events | How to move |
| Ears | Amount of concern and the last sound | How to move |
| Visuals | State colour, markers, lights | State |

- The state is an enum (patrol, listen, chase, investigate, return). One `loop` calls a `<suspends>` function per state and uses its return value as the next state. Write interrupts with `race`.
- Give eyes and ears "wait functions that return immediately if the condition already holds", so nothing that happens during a state change is lost.

### 2. Line-of-sight pitfalls
- `FindSweepHits` returns every hit along the path. Exclude your own and the target's body, then check that there are zero blockers.
- `FindAncestorComponents` / `FindAncestorEntities` **do not include the starting entity**. To exclude the NPC's own mesh, look at yourself first.
- A player's character entity is **not a child** of the player, and an `agent[...]` cast does not identify it. Compare with `GetFortCharacter[].GetEntity[]` of everyone from `GetPlayspaceForEntity[]`.
- Use the same function for detection, focus and walking so the results never disagree.

The caller passes the eye position and the target entity, as in `if (CanSee[EyePosition, TargetEntity]):`.

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

# Attach to the top entity of the NPC, with the body mesh on it or its descendants
line_of_sight_component<public> := class<final_super>(component):
    # Succeeds when nothing blocks the view, ignoring the bodies and held items of both sides
    CanSee<public>(Eye:vector3, Target:entity)<decides><transacts>:void =
        TargetPosition := Target.GetGlobalTransform().Translation
        # A held item is hit as a descendant of the player (agent),
        # not of the character
        Owner:entity = if (Agent := Target.GetComponent[possessable_component].Agent?) then Agent else Target
        Blockers := for:
            Hit : Entity.FindSweepHits(TargetPosition - Eye, transform{Translation := Eye}, collision_point{})
            Hit.TargetVolume.Collidable?
            Other := Hit.TargetMeshHandle.GetEntity[]
            not IsPartOf[Other, Entity]
            not IsPartOf[Other, Target]
            not IsPartOf[Other, Owner]
        do:
            Hit
        Blockers.Length = 0

    # Succeeds when E is Root itself or one of its descendants
    IsPartOf(E:entity, Root:entity)<decides><transacts>:void =
        if (E <> Root):
            IsPartOf[E.GetParent[], Root]
```
(type-checked, v44.10)

If nothing is left after dropping your own body and the target's body and held items, the target counts as seen. Do not attach this to a child entity used only as the eyes: your own body on the parent would then count as a blocker.

### 3. Take time to spot and to lose
- Accumulate the seconds the target is visible and spot it when the threshold is reached; decrease when not visible. Losing works the same way. Turning a corner does not flip the state.
- Check two points, torso and eyes. With one point a low wall gives extreme results.

### 4. Pass sounds to the ears as values that carry a reach
- A sound is a struct with kind, origin, **place to investigate**, reach and who made it. For a call to allies, put the target's position, not the caller's, as the place to investigate.
- Ears: audible if `distance < reach x hearing skill x (0.5 through a wall)`. Before checking walls, drop sounds that could not reach even without one.
- Add "concern" for each sound and let it decay. Two levels: a little makes the NPC stop and look toward the sound, a lot makes it go and check. Computing the decay from elapsed time when reading needs no loop.
- For footsteps, sum the player's horizontal speed and emit one per fixed distance. None while crouching. Judge a landing when `IsOnGround[]` returns, using the airborne time.

### 5. Legs: go around walls and retrace the path
- Probe forward with three lines: left, centre and right of the body. If blocked, turn by 35, 70 and 105 degrees. **Remember which side you turn** and keep it until that side is blocked. Choosing again every time makes it jitter in front of walls.
- After leaving the patrol path, remember a point every fixed distance and walk back from the newest. You can return without path finding.
- Cap the time spent heading to one place, for dead ends.
- Do not put height-changing motions such as hops inside `race`; if cancelled midway the NPC stays in the air.

### 6. To make it defeatable, add "down" to the states and stop all senses together
- Add "down" to the enum and add the defeat event to the brain's `race` so it can be entered from any state. Leave it only on a reset such as round start.
- When down, close the eyes (forget spotted targets), turn off lights and hide map markers. Split list functions into "everyone" and "standing", and use the latter for radar, scan and calls to allies. Ignore recall orders while down.
- For "only defeatable while unnoticed", check both that the enemy has spotted nobody and that no enemy is chasing you. Make the weapon reach a little longer than the distance at which it notices you from behind.
- Tipping the body rotates around the feet, so lift it by half the body width to keep it out of the floor. It can be defeated mid-hop, so measure the floor height again at the start.
- A marker attached high as a child falls with the body and flies sideways. Remove or hide it.

## Anti-patterns
- Lining up `logic` flags for chasing, investigating and alert.
- A visual component that rewrites the state.
- Switching the instant it spots, and losing the instant it cannot see.

## Related
- [Perception API](PerceptionApi.md)
- [Scene Graph Navigation pathfinding](NavigationFindPath.md)
- [Constraints and workarounds of standard Scene Graph components / APIs](SceneGraphApiConstraints.md)
- [03_UI_Presentation/LightingAndNonLumen](../03_UI_Presentation/LightingAndNonLumen.md)
