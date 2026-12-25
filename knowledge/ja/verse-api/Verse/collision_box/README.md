# collision_box

> 要約: 当たり判定を調べるときに渡す、箱の形です。部屋やマス目のように、縦横高さの違う範囲を調べられます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
建築ゲームで「このマスは空いているか」を調べたり、部屋の中にいる物を集めたりするのに使います。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# 1辺CellSizeのマスが空いていれば成功する。Contextは同じシーンにあるentityなら何でもよい
IsCellFree<public>(Context:entity, CellCenter:vector3, CellSize:float)<transacts><decides>:void =
    # 隣のマスの物に触れないように、少しだけ小さくする
    HalfSize := CellSize / 2.0 - 2.0
    Cell := collision_box{Extents := vector3{Forward := HalfSize, Left := HalfSize, Up := HalfSize}}
    Occupants := for (Hit : Context.FindOverlapHits(transform{Translation := CellCenter}, Cell)):
        Hit
    Occupants.Length = 0
```

## 動きと注意点
- `Extents`は全体の大きさではなく、中心から面までの長さです。1辺2mの箱なら100を入れます。v44.00で、中心から50cm離れた相手には、60の箱は届き、40の箱は届きませんでした。
- 床の上のマスを調べると、床も結果に入ります。箱を床から少し浮かせるか、相手を絞ります。
- レベルに直接置いたStaticMeshのアクターは見つかりません（[Scene Graphの制約](../../../uefn/02_SceneGraphDesign/SceneGraphApiConstraints.md)）。調べたい壁は、`entity`のメッシュで作ります。

## 宣言
```verse
# An axis-aligned collision box.
collision_box<native><public> := class(collision_element):
    var Extents<public>:(/Verse.org/SpatialMath:)vector3
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Extents` | `vector3` | 中心から面までの長さ（cm）。全体の大きさの半分。 |

## 関連
- [collision_sphere](../collision_sphere/README.md)
- [当たり判定の決まり](../../../uefn/02_SceneGraphDesign/MeshCollision.md)
