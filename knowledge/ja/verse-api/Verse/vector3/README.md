# vector3

> 要約: 前（`Forward`）・左（`Left`）・上（`Up`）の3つの数で、位置や「どちらへどれだけ」というずれを表す値です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SpatialMath`

## 軸の向きと単位
位置や距離として使うときの単位はcmです。`vector3{Forward := 300.0}`は「前へ3m」で、書かなかった成分は0になります。右はLeftのマイナス、下はUpのマイナスで表します。

| `/Verse.org`の成分 | エディターや旧来のAPIのX・Y・Z |
| --- | --- |
| `Forward` | X |
| `Left` | Yの符号を逆にした値 |
| `Up` | Z |

X・Y・Zの値を写すときに間違えやすいのが`Left`です。Yは右が正なので、(1, 2, 3)は`Forward`が1、`Left`が-2、`Up`が3になります。符号を変えずに入れると、左右が反転した場所に出ます。大きさの倍率（`Scale`）は向きではないので、Yの値をそのまま`Left`に入れます。

## 使い方
### 目的地へ、決まった速さで進む
位置どうしの引き算、長さ、方向の取り出しを組み合わせた例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# シーンに1回だけ入れる物の例。外して入れ直すと、そこからまた同じだけ進む
slide_to_goal_component<public> := class<final_super>(component):

    # 今の位置から見た行き先（cm）
    @editable
    GoalOffset:vector3 = vector3{Forward := 500.0, Up := 100.0}

    # 1秒に進む距離（cm）
    @editable
    Speed:float = 200.0

    OnSimulate<override>()<suspends>:void =
        Goal := Entity.GetGlobalTransform().Translation + GoalOffset
        var LastTime:float = GetSimulationElapsedTime()
        loop:
            Sleep(0.0)
            Now := GetSimulationElapsedTime()
            StepLength := Speed * (Now - LastTime)
            set LastTime = Now
            Arrived := StepToward(Goal, StepLength)
            if (Arrived?):
                break
        Print("着いた")

    # 1歩進む。着いたらtrue
    StepToward(Goal:vector3, StepLength:float):logic =
        Current := Entity.GetGlobalTransform()
        Offset := Goal - Current.Translation
        Arrived := logic{Offset.Length() <= StepLength}
        NewPosition :=
            if (Arrived?):
                Goal
            else:
                Current.Translation + Offset.MakeUnitVector() * StepLength
        NewTransform := transform:
            Translation := NewPosition
            Rotation := Current.Rotation
            Scale := Current.Scale
        Entity.SetGlobalTransform(NewTransform)
        Arrived
```

`Goal - Current.Translation`は「行き先 - 今の位置」で、行き先までのずれになります。逆に引くと、反対へ進みます。ずれを`MakeUnitVector()`で長さ1にして、進みたい距離を掛けると、どれだけ離れていても同じ速さになります。

残りが1歩より短いときに目的地へ置いて終えているのは、行き過ぎて往復するのを防ぐためです。同時に、長さ0のずれを`MakeUnitVector()`へ渡すのも防いでいます（[MakeUnitVector](MakeUnitVector.md)）。

### 範囲の中かを調べる
2点の距離は[Distance](../SpatialMath/README.md)で測れます。ジャンプで外れてほしくない判定には、高さを無視する`DistanceForwardLeft`が向いています。ずれをすでに持っているなら、`Length()`と`LengthForwardLeft()`が同じ役目をします。

たくさんの相手と比べる処理では、`Offset.LengthSquared() <= Radius * Radius`のように2乗どうしで比べると、平方根の計算を省けます。

### 同じ位置かを調べる
`=`は、小数の最後の桁まで同じときだけ成功します。計算して作った位置を比べる場合は、許す差を渡して`IsAlmostEqual[A, B, 0.01]`と書きます。0に近いかどうかなら`V.IsAlmostZero[0.01]`です。どちらも成分ごとの差を見るので、斜めのずれは許した値より少し長くても成功します。

## 動きと注意点
- 数を掛けるときは`V * 2.0`と書きます。`V * 2`のように整数を掛ける形はありません。
- `V * W`と`V / W`は成分ごとの掛け算・割り算です。内積は`DotProduct`、外積は`CrossProduct`で求めます。
- 0で割っても失敗せず、成分が`Inf`か`NaN`になります。`NaN`は`=`で自分自身と一致してしまうので、`=`では見つけられません。`V.IsFinite[]`は、3成分とも普通の数なら`V`を返し、そうでなければ失敗します。
- セーブデータに入れられます。`transform`と`rotation`は入れられないので、位置だけを保存する場合に使います。
- `/UnrealEngine.com/Temporary/SpatialMath`の`vector3`は別の型で、そのままでは代入も足し算もできません（[2つのSpatialMathの違い](../../UnrealEngine/SpatialMath/README.md)）。

## 宣言
```verse
@import_as("/*.FVVector3")
# 3-dimensional vector with `float` components.
vector3<native><public> := struct<concrete><computes><persistable><uht_comparable><predicts>:
    @editable
    # The Left (was -Y) component of this vector.
    Left<native><predicts><public>:float = external {}

    @editable
    # The Up (was Z) component of this vector.
    Up<native><predicts><public>:float = external {}

    @editable
    # The Forward (was X) component of this vector.
    Forward<native><predicts><public>:float = external {}
```

拡張関数:

```verse
# Makes a unit length `vector3` pointing in the same direction of `V`.
(V:vector3).MakeUnitVector<public>()<reads><predicts>:vector3 = external {}

# Returns the length of `V`.
(V:vector3).Length<public>()<reads><predicts>:float = external {}

# Returns the squared length of `V`.
(V:vector3).LengthSquared<public>()<computes><predicts>:float = external {}

# Returns the length of `V` as if `V.Up = 0.0`.
(V:vector3).LengthForwardLeft<public>()<reads><predicts>:float = external {}

# Returns the squared length of `V` as if `V.Up = 0.0`.
(V:vector3).LengthSquaredForwardLeft<public>()<reads><predicts>:float = external {}

# Returns `V` if all components are finite.
# Fails if any of the components are not finite.
(V:vector3).(/Verse.org/SpatialMath:)IsFinite<public>()<computes><decides><predicts>:vector3 = external {}

# Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`.
(V:vector3).(/Verse.org/SpatialMath:)IsAlmostZero<public>(AbsoluteTolerance:float)<computes><decides><predicts>:void = external {}
```

## 関数と演算子
| 書き方 | 結果 |
| --- | --- |
| `A + B`、`A - B`、`-A` | 成分ごとの和・差・符号の反転 |
| `V * 2.0`、`2.0 * V`、`V / 2.0` | 長さを変える |
| `V * Rotation` | 向きを回す（[operator'*'](../SpatialMath/operator_mul.md)） |
| `V * Transform` | 大きさ・回転・移動を順に当てる |
| [`V.MakeUnitVector()`](MakeUnitVector.md) | 向きはそのままで、長さを1にする |
| `V.Length()`、`V.LengthSquared()` | 長さ、長さの2乗 |
| `V.LengthForwardLeft()`、`V.LengthSquaredForwardLeft()` | 高さを無視した長さ、その2乗 |
| `V.IsFinite[]` | `NaN`と`Inf`が無ければ`V`を返す。あれば失敗する |
| `V.IsAlmostZero[Tolerance]` | 3成分とも0から`Tolerance`以内なら成功する |

## 関連
- [SpatialMath（距離・内積・補間）](../SpatialMath/README.md)
- [learn: vector3で距離と方向を求める](https://learn.gorosuke.net/verse-math/vector/vector3/)
- [一番近いプレイヤーを追いかける](../../../uefn/06_Samples/ChasePlayer.md)
