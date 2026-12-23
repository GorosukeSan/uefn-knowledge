# Camera Shake (Spawning and Removing a Prop with a CameraShakeSource)

> Summary: When you want to shake the camera of a specific player or across a wide area. Verse has no per-player shake API (as of v44.00), so spawn a BP with a CameraShakeSourceComponent as a prop to shake, and remove it to stop. A shake is decided by "whether the **camera** is inside the attenuation radius", so while a far camera is active, widen the radius to cover the whole area.
> Applies to: UEFN v43.00 | Confidence: Unverified (based on v43 digest declarations; shaking / not shaking behavior and whether the view position matches are unverified)

## Problem / Background
- Verse has no API to shake the camera per player (as of v44.00; not in the v44.00 digest declarations).
- A shake is decided by "whether the **camera** is inside the Shake Source's attenuation radius". With a camera away from the character (such as a far-away camera), a small radius at the character's position does not shake it.

## Solution

### 1. Spawn and remove a BP with a CameraShakeSourceComponent as a prop
- Prepare a BP with a CameraShakeSourceComponent as a `creative_prop_asset`, spawn it where you want the shake, and remove it to stop.
- Other players inside the radius shake too.
- The attenuation radius is a BP setting and cannot be changed from Verse. Prepare BPs with different radii as separate `creative_prop_asset`s.
- There is public information that `GetViewLocation()` returned the position of the player's camera, not the point being looked at (Unverified: as of 2023; this concerns the standard camera, and the behaviour with camera devices or Scene Graph cameras is unknown). To find the point being looked at, extend forward along `GetViewRotation()`.

### Shake from an individual's viewpoint
For an individual, spawn it with a small radius at the `GetViewLocation()` position (the viewpoint). Unverified: whether the viewpoint position matches the real camera position.

(type-checked, v44.00)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }

# Where it lives: a device placed once in the level. Shakes the camera of the player who pressed the button.
# ShakeAsset is a BP with a small attenuation radius.
personal_shake_device<public> := class(creative_device):
    @editable
    Button:button_device = button_device{}
    @editable
    ShakeAsset:creative_prop_asset = DefaultCreativePropAsset
    @editable
    Seconds:float = 1.0

    OnBegin<override>()<suspends>:void =
        PressSubscription := Button.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            PressSubscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        if (Fort := Agent.GetFortCharacter[]):
            spawn{ShakeAt(Fort.GetViewLocation())}

    ShakeAt(Position:vector3)<suspends>:void =
        Result := SpawnProp(ShakeAsset, Position, IdentityRotation())
        if (Prop := Result(0)?):
            defer:
                Prop.Dispose()
            Sleep(Seconds)
```

### 2. When the camera is far, spawn one prop with a radius that covers the whole area
- A small radius does not reach a far camera away from the character. Spawn one BP at the center of the area whose radius covers the whole area (larger than the distance to the camera).
- When nothing shakes, first check "does the radius reach the camera's position?".

### Shake a wide area
(type-checked, v44.00)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }

# Where it lives: a device placed once, at the center of the area. Shakes every camera inside the radius.
# WideShakeAsset is a BP whose attenuation radius is larger than the distance to any camera.
wide_shake_device<public> := class(creative_device):
    @editable
    Button:button_device = button_device{}
    @editable
    WideShakeAsset:creative_prop_asset = DefaultCreativePropAsset
    @editable
    Seconds:float = 1.0

    OnBegin<override>()<suspends>:void =
        PressSubscription := Button.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            PressSubscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        spawn{Shake()}

    Shake()<suspends>:void =
        Result := SpawnProp(WideShakeAsset, GetTransform().Translation, IdentityRotation())
        if (Prop := Result(0)?):
            defer:
                Prop.Dispose()
            Sleep(Seconds)
```

## Anti-patterns
- Spawning with a small radius at the character's position and expecting players on a fixed or far camera to shake too.

## Related
- [CameraDevices](CameraDevices.md)
- [CinematicSequenceDevice](CinematicSequenceDevice.md)
