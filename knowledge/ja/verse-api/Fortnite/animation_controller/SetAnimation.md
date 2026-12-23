# animation_controller.SetAnimation

> 要約: `Keyframes` の順に処理されるアニメーションを設定する。`Mode` で `animation_mode` を指定できる。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`

## 宣言
```verse
# Sets the animation for the `animation_controller`. Animations are processed in the order provided in `Keyframes`. See notes in `keyframe_delta` and `animation_mode` for more details on controlling the animations.
SetAnimation<public>(Keyframes:[]keyframe_delta, ?Mode:animation_mode):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、GetState の変化と、小道具の位置が指定した量だけ動いたこと）: `小道具の animation_controller: GetState → 何も入れずに Play → SetAnimation（1 秒で上 300cm、次の 1 秒で前 200cm、OneShot）→ Play → AwaitNextKeyframe → 位置 → 最後まで` → `state=NotSet await=NotPlaying | set=Stopped play=Playing await=Reached moved=(L=0.000000,U=300.000000,F=0.345969) await=Reached moved=(L=0.000000,U=300.000000,F=200.000000) end=Stopped | stop moved=(L=0.000000,U=300.000000,F=200.000000) valid=1 ev=key1,key2,done`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 小道具を 200cm 持ち上げ、行きと帰りを繰り返す（PingPong）。
setanimation_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        if (Controller := Prop.GetAnimationController[]):
            Rise := keyframe_delta{
                DeltaLocation := vector3{X := 0.0, Y := 0.0, Z := 200.0},
                Time := 1.5,
                Interpolation := InterpolationTypes.EaseInOut}
            Controller.SetAnimation(array{Rise}, ?Mode := animation_mode.PingPong)
            Controller.Play()
```
