# contact_point

> Summary: One point where two objects touched: its position, the direction of the surface, the strength of the impact and how deep they overlapped.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## How to use it
They arrive in `ContactPoints` on a [collision_hit](../collision_hit/README.md), one for each touching point. For sparks or scratches, place the effect at `ContactPosition` and send it along `ContactNormal`.

This picks the point with the strongest impact.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# Fails when there are no contact points
FindStrongestContact(Hit:collision_hit)<transacts><decides>:contact_point =
    var Strongest:contact_point = Hit.ContactPoints[0]
    for:
        Point : Hit.ContactPoints
        Point.ContactImpulse.Length() > Strongest.ContactImpulse.Length()
    do:
        set Strongest = Point
    Strongest
```

`ContactImpulse` is a vector, so compare strengths with `Length()`. The same value lets you skip the sound for a light touch.

## Behavior and notes
It is `@experimental`, so you cannot use it in a published island.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
contact_point<native><public> := struct<epic_internal>:
    ContactPosition<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    ContactNormal<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    ContactImpulse<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    ContactDepth<native><public>:float = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ContactPosition` | `vector3` | Where they touched, in world space |
| `ContactNormal` | `vector3` | Normal of the touched surface |
| `ContactImpulse` | `vector3` | Impulse of the impact |
| `ContactDepth` | `float` | How deep they overlap |
