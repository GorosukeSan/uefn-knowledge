# 出現・消滅・浮遊の動きの演出

> 要約: 物がいきなり現れたり消えたりして唐突に見えるときのために、「ぽんと出す」「しゅっと消す」「ふわふわ浮かせる」動きの付け方を紹介します。
> 対象: UEFN v44.00 ／ 確かさ: 公式ドキュメント（digest の宣言）

## 何が困るのか

生成や削除を一瞬で行うと、どうしても唐突に見えます。かといって消える演出を足すと、今度は消えている途中の物がカウントや判定に残ってしまうことがあります。

出現と消滅はスケールのイージングで、浮遊は`keyframe_delta`のループアニメーションで作っていきます。

## 作り方
### 1. 出現・消滅はスケールのイージング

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

このcomponentを付けたentityは、開始時にぽんと大きくなります。今の大きさと0.01倍の間を`1 - (1 - t)^2`で補間して、毎フレームTransformを設定しています。位置と向きは毎フレームその時点の値を使うので、動いている物にもそのまま使えます。

`spawn{GrowIn(GrowSeconds)}`で呼んでいるので、大きくなり終わるのを待たずに次へ進みます。

使っているのは、`/Verse.org/SceneGraph`の`(entity).GetGlobalTransform()`と`SetGlobalTransform(transform)`、`/Verse.org/SpatialMath`の`transform`と`vector3 * float`、`/Verse.org/Simulation`の`GetSimulationElapsedTime()`です（digest（v43.00））。旧`/UnrealEngine.com/Temporary/SpatialMath`の型と混ぜないようにしてください。

#### 消すときは縮めてから取り除く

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

消すときは、先に「退場中」のフラグIsExitingを立てて、それから`spawn{}`で縮めて、最後に`RemoveFromParent`します。数える側はIsExitingがtrueの物を生存数に入れないようにします。これを忘れると、消えかけの敵がまだ残っている扱いになります。

`Remove()`は、ダメージ処理やタイマーなど、消すと判断した側から呼びます。

### 2. creative_propの浮遊はAnimationControllerのkeyframe_deltaループ

creative_propをふわふわさせたい場合は、`Prop.GetAnimationController[]`を使います。上昇と下降の2つの`keyframe_delta`（Zの±、EaseInOut）を`SetAnimation(..., ?Mode := animation_mode.Loop)`で設定して、`Play()`するだけです。Verseで毎フレーム動かさないので、サーバーの更新間隔によるカクつきは出ないはずですが、実機では比べていません。

```verse
# 断片: 上昇の 1 つだけ。下降は Z を逆符号にした同じ形で、`GetAnimationController[]` が成功する分岐の中で 2 つを配列にして `SetAnimation` する
# 上昇（v44.00 以降の書き方の例。未検証: 実機の見た目は確認していない）
Up := keyframe_delta:
    DeltaTransform := (/Verse.org/SpatialMath:)transform{Translation := (/Verse.org/SpatialMath:)vector3{Up := 30.0}}
    Time := 1.0
    Interpolation := InterpolationTypes.EaseInOut
```

v44.00では`keyframe_delta.DeltaTransform:(/Verse.org/SpatialMath:)transform`が使えて、`DeltaLocation` / `DeltaRotation`（旧`Temporary/SpatialMath`の型）は既定値付きになりました（digest（v44.00））。新しく書くなら`DeltaTransform`だけ渡せば、旧SpatialMathの型を使わずに済みます。

もし両方渡した場合は、移動は足し算、回転は`DeltaRotation`の後に`DeltaTransform`の回転、拡大は掛け算で合わさります。`Loop`にするときは、移動と回転の合計が0になるようにしてください。

v43.12までは`DeltaTransform`が無く、`DeltaLocation` / `DeltaRotation`（`/UnrealEngine.com/Temporary/SpatialMath`の型）を必ず渡す必要がありました。

### 3. 壊れた瞬間のエフェクトはpropのDeath Particles

壊れた瞬間にエフェクトを出すだけなら、Verseは要りません。これは2023年の公開情報で、まだ確かめていません。propのBlueprintの「Death Particles」にエフェクトを入れておくと、ダメージで壊れたときにその場で再生されます。

propを壊れるようにするには、Prop Manipulatorデバイスの耐久力の設定を有効にして値を入れます。デバイスは対象のpropに触れるように置くか、ゾーンの範囲で指定してください。ゾーンで指定すると範囲内のほかのpropも対象になるので、気を付けましょう（[SequencerSessionBehavior](SequencerSessionBehavior.md)の3）。

### 4. 動く床・回る障害物でプレイヤーを押したいなら、小道具移動装置

これは2025年の公開情報で、まだ確かめていません。レベルシーケンスで動かした物は、プレイヤーを押せずに埋もれることがあるとされています。押されてほしい物は、`prop_mover_device`（小道具移動装置）を先に試すのがオススメです。ただ当たり判定は広めに取られるらしく、ぎりぎりで当たるような細かい判定は難しそうです。

回転も設定できます。「小道具の選択」で参照を選ぶと、軸を小道具から離れた所に置けて、軸とピボットはエディタで見えます。繰り返すかどうかの設定は下の方にあります。

## やってしまいがちなこと

- 消える演出の途中の物は、生存数に数えないでください
- 浮遊を、Verseの毎フレーム`MoveTo`で作るのは避けましょう

## 確認したこと
- 公式ドキュメント（digestの宣言）: コードで使っているAPIと、`keyframe_delta`のv44.00での変更。
- 未検証: `keyframe_delta`のループでカクつきが出ないことは設計からの推測で、実機では比べていません。
- 未検証: 浮遊の`keyframe_delta`のコードは、実機の見た目を確認していません。
- 未検証: Death Particlesの内容は2023年、小道具移動装置の内容は2025年の公開情報です。

## 関連
- [SequencerSessionBehavior](SequencerSessionBehavior.md)
- [02_SceneGraphDesign/RuntimeEntityConstruction](../02_SceneGraphDesign/RuntimeEntityConstruction.md)
