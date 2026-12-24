# loop_keyframed_movement_playback_mode

> 要約: `keyframed_movement_component`に「最後まで行ったら、最初の場所に戻ってくり返す」と伝える値です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 使いどころ
同じ向きに流れ続ける物に使います。ベルトコンベアの荷物、背景を横切る雲、ぐるぐる回る巡回などです。行って帰ってくる足場なら、[pingpong](../pingpong_keyframed_movement_playback_mode/README.md)を使います。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# keyframed_movement_componentと同じentityに付ける
drifting_cloud_component<public> := class<final_super>(component):

    @editable
    DistanceCentimeters:float = 8000.0

    @editable
    CrossSeconds:float = 60.0

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
            Change := transform{Translation := vector3{Left := DistanceCentimeters}, Scale := vector3{}}
            # くり返しの継ぎ目で速さが変わらないように、等速にする
            Step := keyframed_movement_delta:
                Transform := Change
                Duration := CrossSeconds
                Easing := linear_easing_function{}
            Mover.SetKeyframes(array{Step}, loop_keyframed_movement_playback_mode{})
            Mover.Play()
```

## 動きと注意点
- 移動量は積み重なりません。最後まで行くと、始めの場所へ一瞬で戻ります。v44.00で、0.4秒で100cm上がる動きを0.6秒後に見ると、150cmではなく50cmの高さでした。
- 飛ぶのを見せたくないなら、見えない場所で始めて見えない場所で終えるか、動きをすべて足すと0になる一周の道のりにします。
- 終わりがないので、`FinishedEvent`は待てません。止めるのは`Stop()`か`Pause()`です。

## 宣言
```verse
# Play once and repeat indefinitely.
loop_keyframed_movement_playback_mode<native><public> := class<final><concrete><computes>(keyframed_movement_playback_mode):
```

## 関連
- [SetKeyframes](../keyframed_movement_component/SetKeyframes.md)
- [oneshot_keyframed_movement_playback_mode](../oneshot_keyframed_movement_playback_mode/README.md)
