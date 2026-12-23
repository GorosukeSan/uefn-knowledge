# 扉や足場をなめらかに動かす

> 要約: テレポートだと瞬間移動に見えるので、指定した時間をかけて、加速と減速をつけて動かしたいときに使います。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# 操作するたびに、上がる・下がるをなめらかに切り替える扉
sliding_door_component := class<final_super>(component):

    # 上がる高さ（cm）
    @editable
    RiseHeight:float = 300.0

    @editable
    MoveSeconds:float = 1.5

    OnSimulate<override>()<suspends>:void =
        if:
            Interactable := Entity.GetComponent[interactable_component]
            Mover := Entity.GetComponent[keyframed_movement_component]
        then:
            loop:
                Interactable.SucceededEvent.Await()
                Move(Mover, RiseHeight)
                Interactable.SucceededEvent.Await()
                Move(Mover, -RiseHeight)

    # 今の位置から Offset だけ動かし、終わるまで待つ
    Move(Mover:keyframed_movement_component, Offset:float)<suspends>:void =
        Delta := keyframed_movement_delta:
            # Scale は「増える分」なので 0 にする。省くと 1 になり、動くたびに大きくなる
            Transform := transform{Translation := vector3{Up := Offset}, Scale := vector3{}}
            Duration := MoveSeconds
            Easing := ease_in_out_cubic_bezier_easing_function{}
        Mover.SetKeyframes(array{Delta}, oneshot_keyframed_movement_playback_mode{})
        Mover.Play()
        Mover.FinishedEvent.Await()
```

## 全体の流れ
1. 開始時に、同じentityの`interactable_component`と`keyframed_movement_component`を取り出します。
2. 操作を待ち、`Move`で上へ動かして、動き終わるまで待ちます。
3. もう一度操作を待ち、下へ動かします。これを繰り返します。
4. `Move`は差分のキーフレームを1つ作り、設定して再生し、`FinishedEvent`を待ちます。

「次が上か下か」を変数に持たず、処理が今どの行にいるかで表しています。2回の`Await`と2回の`Move`を順に書くだけで、交互になります。

## 解説
### 2つの部品がそろったときだけ始める
```verse
# 断片
        if:
            Interactable := Entity.GetComponent[interactable_component]
            Mover := Entity.GetComponent[keyframed_movement_component]
        then:
```
どちらが欠けても何もできないので、1つの条件にまとめています。`loop`は`then:`の側に置きます。条件の中は失敗コンテキストで、待つ処理は書けません。

### 向きはloopの中の行の順で表す
```verse
# 断片
            loop:
                Interactable.SucceededEvent.Await()
                Move(Mover, RiseHeight)
                Interactable.SucceededEvent.Await()
                Move(Mover, -RiseHeight)
```
`IsRaised`のようなフラグを持つと、書き換え忘れで扉の位置とずれることがあります。この形なら、上げた次は必ず下げます。途中で向きを変えたい（動いている最中の操作で引き返す）場合は、この形では表せません。

`Move`の間は誰も`SucceededEvent`を待っていないので、その間の操作は拾われません。二重に動き出さない仕組みを足さなくてよいわけです。

### Moveは「終わるまで待つ」までを1つにする
```verse
# 断片
        Mover.SetKeyframes(array{Delta}, oneshot_keyframed_movement_playback_mode{})
        Mover.Play()
        Mover.FinishedEvent.Await()
```
`SetKeyframes`は設定するだけで、動き出すのは`Play`からです。待つ所まで関数の中に入れてあるので、`Move`から戻れば扉は動き終わっています。`<suspends>`が付くのはこの`Await`があるためです。

`SetKeyframes`は進行中の動きを止め、呼んだ時点の位置を基準にし直します（[SetKeyframes](../../verse-api/Verse/keyframed_movement_component/SetKeyframes.md)）。動いている途中で差分を重ねると、行き先がずれていくので、待ってから次を受け付ける作りが合っています。

### 差分のScaleは0にする
```verse
# 断片
            # Scale は「増える分」なので 0 にする。省くと 1 になり、動くたびに大きくなる
            Transform := transform{Translation := vector3{Up := Offset}, Scale := vector3{}}
```
キーフレームは今の状態からの差分です。位置は+300と-300を渡せば往復し、大きさを変えないなら0を足します。`transform`の`Scale`の既定値は1なので、位置だけを書いた形とは意味が変わります。

### 回数の決まった再生を選ぶ
`oneshot`にしているのは、終わりが決まっていて`FinishedEvent`が来るからです。`loop`や`pingpong`の再生は終わりがないので、同じように待つと次の行へ進みません。往復し続ける足場のように、終わりを待たないものに使います。

## 置き方
1. 扉のentityに、mesh_componentのほかにkeyframed_movement_componentとbasic_interactable_componentを付けます。
2. 同じentityにsliding_door_componentを付けます。
3. RiseHeightに上がる高さ（cm）、MoveSecondsにかける秒数（0より大きい数）を入れます。

## 「こうしたい」のとき
### ずっと往復させたい
```verse
# 断片: 操作なしで往復し続ける足場
    OnSimulate<override>()<suspends>:void =
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
            Delta := keyframed_movement_delta:
                Transform := transform{Translation := vector3{Up := RiseHeight}, Scale := vector3{}}
                Duration := MoveSeconds
                Easing := ease_in_out_cubic_bezier_easing_function{}
            Mover.SetKeyframes(array{Delta}, pingpong_keyframed_movement_playback_mode{})
            Mover.Play()
```
再生の種類をpingpongにすると、行きと帰りを繰り返します。FinishedEventは終わりの無い再生では来ないので、待たないでください。

### 仕掛けの小道具を動かしたい
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# 小道具を目印の位置と向きまで動かす（Scene Graph を使わない場合）
prop_tween_device := class(creative_device):

    @editable
    StartButton:button_device = button_device{}

    @editable
    Target:creative_prop = creative_prop{}

    @editable
    Goal:creative_prop = creative_prop{}

    @editable
    MoveSeconds:float = 2.0

    OnBegin<override>()<suspends>:void =
        loop:
            StartButton.InteractedWithEvent.Await()
            if (Target.IsValid[], Goal.IsValid[]):
                GoalTransform := Goal.GetTransform()
                Target.MoveTo(GoalTransform.Translation, GoalTransform.Rotation, MoveSeconds)
```
creative_propならMoveToが使えます。目的地の小道具を置いておけば、数値を入れずに行き先を決められます。壊された小道具の位置を読むと実行時エラーになるので、先にIsValidを確かめています。

## 気をつけること
Stopは、始点には戻さず、その場で止まる記録があります。戻したい場合は、逆向きの移動を再生してください（[Stop](../../verse-api/Verse/keyframed_movement_component/Stop.md)）。

SetKeyframesだけでは動きません。最後にPlayを呼んでください。

扉に人が挟まれた場合の動きは、ここでは確認していません。挟まる場所に置く場合は、UEFNで試してください。

## 確認したこと
- 型チェックで確認（v44.10）: 2つのサンプルのコード。
- 未検証: UEFN での動きと、断片のコード。

## 関連
- [keyframed_movement_component](../../verse-api/Verse/keyframed_movement_component/README.md)
- [キャラの移動の回避策](../04_Gameplay_Platform/CharacterMovementWorkarounds.md)
