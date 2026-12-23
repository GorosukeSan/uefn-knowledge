# entity.PlaySkeletalAnimation

> Summary: Play a skeletal_animation on an entity
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# Play a skeletal_animation on an entity
(Entity:entity).PlaySkeletalAnimation<public>(Animation:skeletal_animation, ?EaseInWindow:easing_window = external {}, ?EaseOutWindow:easing_window = external {})<transacts><decides>:play_skeletal_animation_result = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands
- Extension function: call `X.PlaySkeletalAnimation(...)` on a value of `entity`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Simulation }

# 自前の線形イージング（float -> float で <reads> 以下の関数）
Linear(X:float)<reads>:float = X

# 再生して、イーズアウトの窓を渡す
Play(E:entity, Anim:skeletal_animation):void =
    Out := easing_window{Easing := Linear, Duration := 0.5, Offset := 0.0}
    if (Result := E.PlaySkeletalAnimation[Anim, ?EaseOutWindow := Out]):
        Result.Easeable.EaseOut()
```
