# transform
> 要約: 位置・向き・大きさをまとめた、古い方の型です。デバイスや小道具の`GetTransform()`が返します。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 使いどころ
自分で作って使う場面は、もうほとんどありません。`GetTransform()`を`GetGlobalTransform()`に替えると、同じ内容を`/Verse.org/SpatialMath`の[transform](../../Verse/transform/README.md)で受け取れます。`TeleportTo`や`SpawnProp`も、v44.00からは新しい型を受け取ります。

`@editable`で置いてある値のように古い型が残る所では、[FromTransform](../SpatialMath/README.md)で変換してから使います。位置・向き・大きさを1つずつ変換するより確実です。大きさは左右の符号を変えてはいけない値で、`FromTransform`ならその違いも任せられます。

## 使い方
レベルに置いてある古い型の行き先へ、小道具を移す例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Temporary }
using { /Verse.org/Simulation }

prop_goal_device := class(creative_device):
    @editable
    MovingProp:creative_prop = creative_prop{}

    # レベルに置いた値を残すため、型は変えない
    @editable
    Goal:SpatialMath.transform = SpatialMath.transform:
        Scale := SpatialMath.vector3{X := 1.0, Y := 1.0, Z := 1.0}

    @editable
    MoveSeconds:float = 2.0

    OnBegin<override>()<suspends>:void =
        # ここから先は新しい型だけで書ける
        NewGoal := SpatialMath.FromTransform(Goal)
        Result := MovingProp.MoveTo(NewGoal, MoveSeconds)
        if (Result = move_to_result.WillNotReachDestination):
            Print("行き先まで動けなかった")
```

## 点に当てる計算
点に`transform`を当てる`TransformVector(T, V)`は、大きさ、回転、移動の順に計算します。新しい型では`V * T`と書きます。大きさを除いた`TransformVectorNoScale(T, V)`は、`V * T.Rotation + T.Translation`に当たります。

どちらの型もセーブデータには入れられません。位置だけを`vector3`で保存します。

## 宣言
```verse
# A combination of scale, rotation, and translation, applied in that order.
(/UnrealEngine.com/Temporary/SpatialMath:)transform<native><public> := struct<concrete><computes>:
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Translation` | `(/UnrealEngine.com/Temporary/SpatialMath:)vector3` | 位置（cm）。 |
| `Rotation` | `(/UnrealEngine.com/Temporary/SpatialMath:)rotation` | 向き（[rotation](../rotation/README.md)）。 |
| `Scale` | `(/UnrealEngine.com/Temporary/SpatialMath:)vector3` | 大きさの倍率。軸ごとに持つ。 |

## 関連
- [2つのSpatialMathの違い](../SpatialMath/README.md)
