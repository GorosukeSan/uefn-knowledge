# Getting a player's hand position in Verse

> Summary: Whether the animated hand position can be read, and what to use instead.
> Applies to: UEFN v44.00 | Confidence: Verified (v44.00; the sample is an approximation and type-checked only)

## Problem / Background
You want to put something at the player's hand as it animates. As of v44.00 no way to read that position from Verse was found.

## Solution
Approximate it with a fixed offset from the body.

### Sample
(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Keeps this entity near the right hand of the first player
hand_marker_component<public> := class<final_super>(component):

    # Offset from the body center, in cm
    @editable
    RightDistance:float = 40.0

    @editable
    ForwardDistance:float = 8.0

    @editable
    UpDistance:float = -1.0

    OnSimulate<override>()<suspends>:void =
        loop:
            Sleep(0.0)
            MoveToHand()

    MoveToHand():void =
        if:
            Playspace := Entity.GetPlayspaceForEntity[]
            Player := Playspace.GetPlayers()[0]
            Hand := ApproxRightHand[Player]
        then:
            Current := Entity.GetGlobalTransform()
            NewTransform := transform:
                Translation := Hand
                Rotation := Current.Rotation
                Scale := Current.Scale
            Entity.SetGlobalTransform(NewTransform)

    # A fixed offset from the body; it does not follow the animation
    ApproxRightHand(Player:player)<transacts><decides>:vector3 =
        Character := Player.GetFortCharacter[]
        Character.IsActive[]
        Root := Character.GetEntity[].GetGlobalTransform()
        Offset := vector3:
            Left := -RightDistance
            Up := UpDistance
            Forward := ForwardDistance
        Root.Translation + Offset * Root.Rotation
```

This component keeps its entity near the right hand of the first player: 40 cm right, 8 cm forward and 1 cm down from the body center. It does not follow arm swings or emotes, but it is often enough for something like a light near the hand.

### How to place it
1. Place the marker entity (such as a small mesh) in the level.
2. Add hand_marker_component.
3. Adjust RightDistance, ForwardDistance and UpDistance if needed.

### What was found
The position of a held item (`held_item_template`, `pistol_template`) is set near the hand when equipped and then stays at the same offset from the character. Idle, falling, walking, sprinting, jumping, turning and changing the holding pose all changed it by less than 0.5 cm. Only crouching changed the height offset, by 25 cm, because the character root moves down while the item height does not.

Weapons without a `transform_component` (such as the assault rifle or the torch) return the character's own position, which says nothing about the hand.

| Tried | Result |
|---|---|
| Measuring the held item's position | Stays at a fixed offset |
| `fort_ability_attach_socket` `LeftHand` / `RightHand` | Only used to attach particles; no coordinates can be read |
| Skeleton, bone or socket API | No public API reads bone positions |
| Walking child entities | The character has no entity for bones or sockets |

If you only need something visible on the hand, attach it to the body part instead ([AbilityParticles](../02_SceneGraphDesign/AbilityParticles.md)).

### Variations

#### Handle crouching
Set UpDistance to 24 while crouched. The difference from -1 is the 25 cm the root drops.

#### Match the aim direction
```verse
# fragment
if (Character := Player.GetFortCharacter[]):
    ViewPosition := Character.GetGlobalViewTransform().Translation
```
The view is often a better reference than the hand for aiming.

## Anti-patterns
- Trusting the item position right after equip. Once, on the first equip of a session, it was 100 cm straight above the character. Wait a little and reject values that look unattached.
- Reading `GetGlobalViewTransform` immediately after a teleport: the first read returned the old position.
- Assuming the offset holds for every version or item. It was measured with `held_item_template` on v44.00.

## What was checked
- Type-checked (v44.10): the sample code.
- Verified in game (v44.00): the offset stays constant while idle and across pose changes; crouching changes the height offset.
- Checked one way only (v44.00): the value (-40, -1, 8) cm itself.
- Unverified: the sample at runtime, values during emotes or while playing an animation asset.

## Related
- [MeshPartHandle](../02_SceneGraphDesign/MeshPartHandle.md)
- [AbilityParticles](../02_SceneGraphDesign/AbilityParticles.md)
- [held_item_template](../../verse-api/Fortnite/held_item_template/README.md)
