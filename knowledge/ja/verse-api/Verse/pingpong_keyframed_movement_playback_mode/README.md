# pingpong_keyframed_movement_playback_mode

> 要約: `keyframed_movement_component`の動きを、行きと帰りで往復させ続ける値です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 使いどころ
二つの場所を行き来する足場や、上下に揺れるアイテムに使います。帰りの動きを書く必要はありません。一方向に流し続けたい場合は、[loop_keyframed_movement_playback_mode](../loop_keyframed_movement_playback_mode/README.md)を使います。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# keyframed_movement_componentと同じentityに付ける
shuttle_platform_component<public> := class<final_super>(component):
    @editable
    DistanceCentimeters:float = 600.0

    @editable
    OneWaySeconds:float = 3.0

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
            # 行きの動きだけを書く。帰りは自動で逆向きになる
            Change := transform{Translation := vector3{Left := DistanceCentimeters}, Scale := vector3{}}
            Step := keyframed_movement_delta:
                Transform := Change
                Duration := OneWaySeconds
                Easing := ease_in_out_cubic_bezier_easing_function{}
            Mover.SetKeyframes(array{Step}, pingpong_keyframed_movement_playback_mode{})
            Mover.Play()
```

## 動きと注意点
- `Duration`は片道の秒数です。v44.00で100 cmを0.4秒で上がる動きにすると、0.9秒後は2回目の行きの途中で、高さは約25 cmでした。
- 両端で止まる時間はありません。乗り降りする時間を作りたい場合は、[oneshot_keyframed_movement_playback_mode](../oneshot_keyframed_movement_playback_mode/README.md)で片道ずつ動かし、間に`Sleep`を挟みます。
- 終わりが無いので、止めるときは`Stop()`か`Pause()`を呼び出します。

## 宣言
```verse
# Play continuously reversing direction at each end.
pingpong_keyframed_movement_playback_mode<native><public> := class<final><concrete><computes>(keyframed_movement_playback_mode):
```

## 関連
- [SetKeyframes](../keyframed_movement_component/SetKeyframes.md)
- [扉や足場をなめらかに動かす](../../../uefn/06_Samples/TweenMove.md)
