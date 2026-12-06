# 出現・消滅・浮遊の動きの演出

> 要約: スポーンした物を「ぽんと出す / しゅっと消す」、小物をふわふわ浮かせるなど、短い動きの演出を付けるときの方法。出現・消滅はスケールのイージング、浮遊は `keyframe_delta` のループアニメーション。
> 対象: UEFN v44.00 ／ 確かさ: 公式ドキュメント（digest の宣言）

## 問題 / 背景
- 生成・削除を即時に行うと唐突に見える。
- 消える途中の物がカウントや判定に残る。

## 解決策

### 1. 出現・消滅はスケールのイージング
- 今の大きさと 0.01 倍の間を `1 - (1 - t)^2` で補間し、毎フレーム Transform を設定する。位置と向きは毎フレームその時点の値を使うので、動いている物にも使える。
- 出すときは `spawn{GrowIn(Seconds)}` で待たずに始める。
- 消すときは先に「退場中」フラグを立てて数から外し、`spawn{}` で縮めてから `RemoveFromParent`。

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 付けた entity を開始時にぽんと大きくする
grow_in_component<public> := class<final_super>(component):
    @editable
    GrowSeconds<public>:float = 0.3

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        spawn{GrowIn(GrowSeconds)}

    GrowIn(Seconds:float)<suspends>:void =
        Full := Entity.GetGlobalTransform().Scale
        Start := GetSimulationElapsedTime()
        loop:
            T := Min((GetSimulationElapsedTime() - Start) / Seconds, 1.0)
            K := 1.0 - (1.0 - T) * (1.0 - T)
            Current := Entity.GetGlobalTransform()   # 位置・向きは毎フレームその時点の値
            Entity.SetGlobalTransform(transform{Translation := Current.Translation, Rotation := Current.Rotation, Scale := Full * Max(K, 0.01)})
            if (T >= 1.0):
                break
            Sleep(0.0)
```
- 使う API（digest（v43.00））: `(entity).GetGlobalTransform()` / `SetGlobalTransform(transform)`（`/Verse.org/SceneGraph`）、`transform` と `vector3 * float`（`/Verse.org/SpatialMath`）、`GetSimulationElapsedTime()`（`/Verse.org/Simulation`）。旧 `/UnrealEngine.com/Temporary/SpatialMath` の型と混ぜない。

#### 消す側のサンプル（縮めてから取り除く）

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 付けた entity を消すときに縮めてから取り除く
shrink_out_component<public> := class<final_super>(component):
    @editable
    ShrinkSeconds<public>:float = 0.3

    # 退場中なら true。数える側はこの値で数から外す
    var IsExiting<public>:logic = false

    # 呼ぶ側: 消したいときにこれを呼ぶ（中で spawn する）。二重に呼んでも 1 回だけ縮める
    Remove<public>():void =
        if (IsExiting = false):
            set IsExiting = true
            spawn{ShrinkOut(ShrinkSeconds)}

    ShrinkOut(Seconds:float)<suspends>:void =
        Full := Entity.GetGlobalTransform().Scale
        Start := GetSimulationElapsedTime()
        loop:
            T := Min((GetSimulationElapsedTime() - Start) / Seconds, 1.0)
            K := 1.0 - (1.0 - T) * (1.0 - T)
            Current := Entity.GetGlobalTransform()
            Entity.SetGlobalTransform(transform{Translation := Current.Translation, Rotation := Current.Rotation, Scale := Full * Max(1.0 - K, 0.01)})
            if (T >= 1.0):
                break
            Sleep(0.0)
        Entity.RemoveFromParent()
```
- 数える側は `IsExiting` が true の物を生存数に入れない。`Remove()` を呼ぶのは、消す判断をした側（ダメージ処理やタイマーなど）。

### 2. creative_prop の浮遊は AnimationController の keyframe_delta ループ
- `Prop.GetAnimationController[]` に上昇・下降の 2 つの `keyframe_delta`（Z の ±、EaseInOut）を `SetAnimation(..., ?Mode := animation_mode.Loop)` して `Play()`。
- Verse で毎フレーム動かさないので、サーバー更新間隔のカクつきが出ない（未検証: 設計からの推測で、実機でカクつきの有無は比べていない）。
- v44.00 で `keyframe_delta.DeltaTransform:(/Verse.org/SpatialMath:)transform` が追加され、`DeltaLocation` / `DeltaRotation`（旧 `Temporary/SpatialMath` の型）は既定値付きになった（digest（v44.00））。新しく書くなら `DeltaTransform` だけを渡せば、旧 SpatialMath の型を使わずに済む。両方渡したときは、移動は足し算、回転は `DeltaRotation` の後に `DeltaTransform` の回転、拡大は掛け算で合わさる。`Loop` では移動と回転の合計が 0 になるようにする。

```verse
# 断片: 上昇の 1 つだけ。下降は Z を逆符号にした同じ形で、`GetAnimationController[]` が成功する分岐の中で 2 つを配列にして `SetAnimation` する
# 上昇（v44.00 以降の書き方の例。未検証: 実機の見た目は確認していない）
Up := keyframe_delta:
    DeltaTransform := (/Verse.org/SpatialMath:)transform{Translation := (/Verse.org/SpatialMath:)vector3{Up := 30.0}}
    Time := 1.0
    Interpolation := InterpolationTypes.EaseInOut
```
- v43.12 までは、`keyframe_delta` に `DeltaLocation` / `DeltaRotation`（`/UnrealEngine.com/Temporary/SpatialMath` の型）が必須で、`DeltaTransform` は無かった。

## アンチパターン
- 消滅アニメ中の物を生存数に数え続ける。
- 浮遊を Verse の毎フレーム `MoveTo` で実装する。

## 関連
- [SequencerSessionBehavior](SequencerSessionBehavior.md)
- [02_SceneGraphDesign/RuntimeEntityConstruction](../02_SceneGraphDesign/RuntimeEntityConstruction.md)
