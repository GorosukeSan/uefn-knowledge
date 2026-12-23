# 回り続ける障害物を作る

> 要約: コースに置いた棒や板を、ずっと同じ速さで回したいときのサンプルです。毎フレームの更新は書きません。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

# この entity を上下の軸で回し続ける
rotating_obstacle_component<public> := class<final_super>(component):
    # 1 周にかける秒数
    @editable
    SecondsPerTurn<public>:float = 4.0

    # 逆向きに回すときはオン
    @editable
    Reverse<public>:logic = false

    # 1 周を何個のキーフレームに分けるか（3 以上）
    StepsPerTurn:int = 3
    MinSecondsPerTurn:float = 0.3

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
            Mover.SetKeyframes(MakeTurn(), loop_keyframed_movement_playback_mode{})
            Mover.Play()
        else:
            Print("rotating_obstacle: keyframed_movement_component がありません")

    OnEndSimulation<override>():void =
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
            Mover.Stop()
        (super:)OnEndSimulation()

    # 1 周ぶんのキーフレーム
    MakeTurn():[]keyframed_movement_delta =
        DegreesPerStep := 360.0 / (StepsPerTurn * 1.0)
        Angle := if (Reverse?) then -DegreesPerStep else DegreesPerStep
        StepSeconds := Max(SecondsPerTurn, MinSecondsPerTurn) / (StepsPerTurn * 1.0)
        for (Step := 1..StepsPerTurn):
            keyframed_movement_delta:
                Transform := transform:
                    Rotation := MakeRotationDegrees(vector3{Up := 1.0}, Angle)
                    Scale := vector3{}
                Duration := StepSeconds
                Easing := linear_easing_function{}
```

## 全体の流れ
1. 開始時に、1周ぶんのキーフレームを`MakeTurn`で作ります。
2. 同じentityの`keyframed_movement_component`に渡して、loop再生を始めます。
3. 終わるときに`Stop`を呼びます。

このcomponentが動くのは、開始と終了の2回だけです。回し続ける仕事はエンジン側のcomponentに任せて、こちらは「どう回すか」を組み立てるだけにしています。

## 解説
### 毎フレーム回さず、動きをまとめて渡す
```verse
# 断片
            Mover.SetKeyframes(MakeTurn(), loop_keyframed_movement_playback_mode{})
            Mover.Play()
```
毎フレーム`SetGlobalTransform`で角度を足す作りだと、ループ、角度の積み上げ、止める処理を全部自分で持つことになります。キーフレームなら渡すのは1回で、`OnSimulate`も要りません。`SetKeyframes`は動きを入れるだけなので、続けて`Play`を呼びます（[keyframed_movement_component](../../verse-api/Verse/keyframed_movement_component/README.md)）。

### 1周は3個以上に分ける
```verse
# 断片
        DegreesPerStep := 360.0 / (StepsPerTurn * 1.0)
```
回転は「向き」として渡します。360度を1個で渡すと、回る前と同じ向きを指定したことになります。2個（180度ずつ）では、右回りでも左回りでも同じ向きに着くので、どちらに回るかを指定できません。3個の120度なら近い方の回り方が1つに決まるはずなので（UEFNでは未確認）、3つに分けています。足し終えると元の向きに戻るので、loopのつなぎ目もそろいます。

角度も秒数も`StepsPerTurn`から計算しています。分け方と角度を別々の定数にすると、片方だけ直したときに1周が360度でなくなります。`* 1.0`は、`int`をfloatの計算に入れるためです。

### Scaleには1ではなく0を書く
```verse
# 断片
                    Scale := vector3{}
```
キーフレームのTransformは前の姿勢からの差分で、拡大は足し算です。`Scale`を省くと`transform`の既定値の1が入り、区間ごとに大きくする指定になってしまいます。大きさを変えないときは、ゼロの`vector3{}`を書きます（[SceneGraphApiConstraints](../02_SceneGraphDesign/SceneGraphApiConstraints.md)の6）。

### 同じ形のキーフレームは、forの戻り値で作る
```verse
# 断片
        for (Step := 1..StepsPerTurn):
            keyframed_movement_delta:
```
`for`は本体の値を集めた配列を返す式です。関数の最後に置けば、`var`の配列に足していかなくても、そのまま`[]keyframed_movement_delta`が返ります。`1..StepsPerTurn`は両端を含むので、ちょうど`StepsPerTurn`個です（[for](../../verse-language/for.md)）。

### 入力が0でも壊れないようにする
```verse
# 断片
        StepSeconds := Max(SecondsPerTurn, MinSecondsPerTurn) / (StepsPerTurn * 1.0)
```
`@editable`の値は、置く人が何でも入れられます。0や負の秒数は再生時間として意味が無いので、`Max`で下限をつけています。逆回転は負の秒数ではなく`Reverse`で切り替えます。秒数と向きを分けておくと、下限の処理が向きに影響しません。

### componentが無いときは、黙らずに知らせる
```verse
# 断片
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
            Mover.SetKeyframes(MakeTurn(), loop_keyframed_movement_playback_mode{})
            Mover.Play()
        else:
            Print("rotating_obstacle: keyframed_movement_component がありません")
```
置き忘れはエラーにならず、「回らない」だけに見えます。開始時の`else`でログを出しておくと原因がすぐ分かります。終了側の`if`に`else`が無いのは、止める相手がいなければ何もすることが無いからです。

`OnEndSimulation`で`Stop`を呼ぶのは、再生しているのが別のcomponentだからです。このcomponentだけを外したときにも、回転を止める指示が出ます。

## 置き方
1. 回したいentity（棒のメッシュなど）に`keyframed_movement_component`を追加します。
2. 同じentityに`rotating_obstacle_component`を追加します。
3. `SecondsPerTurn`に1周の秒数、逆向きなら`Reverse`をオンにします。
4. 軸はentityの原点です。原点から離れた物を回したい場合は、原点に親entityを置き、その子にメッシュを置いて、親に2つのcomponentを付けます。

## 「こうしたい」のとき
### 途中で一瞬止めたい

```verse
# 断片
# 呼ぶ側: 同じ component の <suspends> の処理から
Freeze<public>(Seconds:float)<suspends>:void =
    if (Mover := Entity.GetComponent[keyframed_movement_component]):
        Mover.Pause()
        Sleep(Seconds)
        Mover.Play()
```

Pauseで止めて、Playで止めた所から再開します。Stopだと再生位置が先頭に戻り、続きからになりません。なお、v44.00の実機では、Stopしても姿勢は止めた位置のままでした（[Stop](../../verse-api/Verse/keyframed_movement_component/Stop.md)）。

### 振り子のように往復させたい

```verse
# 断片
Swing<public>():void =
    if (Mover := Entity.GetComponent[keyframed_movement_component]):
        Half := keyframed_movement_delta:
            Transform := transform:
                Rotation := MakeRotationDegrees(vector3{Up := 1.0}, 90.0)
                Scale := vector3{}
            Duration := 1.5
            Easing := ease_in_out_cubic_bezier_easing_function{}
        Mover.SetKeyframes(array{Half}, pingpong_keyframed_movement_playback_mode{})
        Mover.Play()
```

キーフレーム1個を`pingpong_keyframed_movement_playback_mode`で渡すと、行って戻るを繰り返します。`ease_in_out`にすると端でゆっくりになります。

## 気をつけること
当たったら倒す、という判定はこのサンプルには入っていません。v43.10 / v44.00では、keyframeで動かしたentityは衝突イベントを出さず、触覚のcomponentでは検出できないと記録しています（[PerceptionApi](../02_SceneGraphDesign/PerceptionApi.md)）。

回る物がプレイヤーを押し出せるかは、確かめていません。押してほしい場合は、小道具移動装置も候補です（[PropMotionPresentation](../03_UI_Presentation/PropMotionPresentation.md)の4。こちらも未検証です）。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルのコードと、「こうしたい」の断片（サンプルに組み込んで確認）。
- 未検証: UEFNでの回転の見た目、つなぎ目の滑らかさ、プレイヤーとの当たり方。

## 関連
- [keyframed_movement_component](../../verse-api/Verse/keyframed_movement_component/README.md)
- [PropMotionPresentation](../03_UI_Presentation/PropMotionPresentation.md)
- [SceneGraphApiConstraints](../02_SceneGraphDesign/SceneGraphApiConstraints.md)
- [MovingPlatform](MovingPlatform.md)
