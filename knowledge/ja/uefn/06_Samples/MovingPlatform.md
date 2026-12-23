# 往復する足場（両端で少し止まる）

> 要約: Scene Graphのentityで、行って帰ってを繰り返す足場やリフトを作りたいときに使います。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

# 足場の entity に、keyframed_movement_component と一緒に付ける
moving_platform_component<public> := class<final_super>(component):
    # 置いた位置から、どれだけ動くか（cm）
    @editable
    Offset:vector3 = vector3{Up := 300.0}

    # 片道にかける秒数
    @editable
    MoveSeconds:float = 3.0

    # 両端で止まる秒数
    @editable
    WaitSeconds:float = 1.0

    OnSimulate<override>()<suspends>:void =
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
            # 行き → 待ち → 帰り → 待ち、をくり返す
            Keyframes := array:
                MakeStep(Offset, MoveSeconds)
                MakeStep(vector3{}, WaitSeconds)
                MakeStep(-Offset, MoveSeconds)
                MakeStep(vector3{}, WaitSeconds)
            Mover.SetKeyframes(Keyframes, loop_keyframed_movement_playback_mode{})
            Mover.Play()
        else:
            Print("keyframed_movement_component is missing")

    MakeStep(Move:vector3, Seconds:float):keyframed_movement_delta =
        # Scale は「増える分」なので 0 にする
        Delta := transform:
            Translation := Move
            Scale := vector3{Forward := 0.0, Left := 0.0, Up := 0.0}
        keyframed_movement_delta{Transform := Delta, Duration := Seconds}
```

## 全体の流れ
1. 同じentityの`keyframed_movement_component`を取り出します。
2. 行き・待ち・帰り・待ちの4つの相対キーフレームを作ります。
3. 繰り返し再生を指定して`SetKeyframes`に渡し、`Play()`します。

「どう動くか」を最初に全部渡して、動かすのは`keyframed_movement_component`に任せます。このcomponentは設定を組み立てる係なので、毎フレームの位置の計算も、時間を測る変数も持ちません。

## 解説
### 動かす役が無いときは、elseで知らせる
```verse
# 断片
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
```
`GetComponent`は、付いていなければ失敗します。足し忘れは置くときに起きやすいので、黙って終わらせず`else`で`Print`しています。外れた場合にすることがあるので、`if`と`else`の形です。

`SetKeyframes`と`Play`は条件に並べず、本体で呼びます。効果指定の無い関数は巻き戻せないため、失敗コンテキストでは呼べません（[SetKeyframes](../../verse-api/Verse/keyframed_movement_component/SetKeyframes.md)）。

### 行き先ではなく、移動量を並べる
```verse
# 断片
                MakeStep(Offset, MoveSeconds)
                MakeStep(vector3{}, WaitSeconds)
                MakeStep(-Offset, MoveSeconds)
                MakeStep(vector3{}, WaitSeconds)
```
`keyframed_movement_delta`は「前の位置からどれだけ変えるか」です。世界座標を書かないので、entityをどこに置いても同じコードが使えます。帰りは`-Offset`で、4つを足すと0になるため、繰り返しても元の場所に戻る組み立てです。

待ちのための`Sleep`は要りません。移動量ゼロのキーフレームが、そのまま停止時間になります。動きと待ちが1本の配列に並ぶので、片方だけがずれることがありません。

### Scaleはゼロを書く
```verse
# 断片
        Delta := transform:
            Translation := Move
            Scale := vector3{Forward := 0.0, Left := 0.0, Up := 0.0}
```
差分の`Scale`は「増える分」です。`transform{}`の既定の`Scale`は1なので、省くと区間ごとに大きさを足す指定になってしまいます（[SceneGraphApiConstraints](../02_SceneGraphDesign/SceneGraphApiConstraints.md)の6）。4か所で同じ書き忘れをしないように、`MakeStep`にまとめています。

### 渡すだけでは動かない
`SetKeyframes`は経路を設定するだけで、`Play()`を呼ぶまで始まりません。また、呼んだ時点の位置が新しい基準になります。再生の途中でもう一度呼ぶと、途中の場所を起点に往復するようになるので、呼ぶのは`OnSimulate`の最初の1回だけにしています。

### loop指定とpingpongの選び方
このサンプルは両端で止まりたいので、帰りと待ちを自分で並べて`loop_keyframed_movement_playback_mode`にしています。行って帰るだけなら、`pingpong_keyframed_movement_playback_mode`で行きの1つを渡せば足ります。行きと帰りで時間を変える、3か所を回る、といった場合は自分で並べる方が向いています。

## 置き方

1. 足場にするentityを置いて、mesh_componentを付けます。
2. 同じentityに`keyframed_movement_component`と`moving_platform_component`を足します。
3. `Offset`に動く向きと距離（cm）を入れます。上下なら`Up`、前後なら`Forward`です。
4. `MoveSeconds`と`WaitSeconds`を調整します。

## 「こうしたい」のとき

### 待たずに往復したい

`pingpong_keyframed_movement_playback_mode`にすると、行きのキーフレーム1つで帰りも再生されます。

```verse
# 断片
Mover.SetKeyframes(array{MakeStep(Offset, MoveSeconds)}, pingpong_keyframed_movement_playback_mode{})
```

### 足場ごとに動き出しをずらしたい

`Play()`の前に少し待ちます。`StartDelay`という`@editable`の`float`を1つ足してください。

```verse
# 断片
Sleep(StartDelay)
Mover.Play()
```

### 途中で止めたい

`Pause()`で止めて、`Play()`で止めた所から再開できます。`Stop()`も止めた位置に残りますが（v44.00の実機で1回確認）、次の`Play()`がどこから始まるかは確認していません。往復の範囲を保ちたいときは`Pause()`を使ってください。

```verse
# 断片
Mover.Pause()
```

## 気をつけること

- 乗ったプレイヤーは、片道600cmの移動では足場と一緒に運ばれました（v44.10、1人。[DeviceReplacement](../04_Gameplay_Platform/DeviceReplacement.md)）。往復を繰り返した場合と、2人以上で乗った場合はまだ確認していません。
- 当たりのある足場の扱いは[SceneGraphApiConstraints](../02_SceneGraphDesign/SceneGraphApiConstraints.md)も見てください。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルのコード。
- 未検証: UEFN での動き。

## 関連
[keyframed_movement_component](../../verse-api/Verse/keyframed_movement_component/README.md) ／ [SceneGraphApiConstraints](../02_SceneGraphDesign/SceneGraphApiConstraints.md) ／ [FallReset](FallReset.md)
