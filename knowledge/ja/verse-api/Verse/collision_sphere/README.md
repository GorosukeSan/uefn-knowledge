# collision_sphere

> 要約: 当たり判定を調べるときに渡す、球の形です。向きを気にせず「半径いくつ以内」で調べられます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
爆発の範囲や拾える距離など、中心からの近さで決める判定に使います。[FindSweepHits](../entity/FindSweepHits.md)に渡せば、太さのある弾の通り道も調べられます。

## 使い方
```verse
# 半径3mの中
Entity.FindOverlapHits(Entity.GetGlobalTransform(), collision_sphere{Radius := 300.0})

# 半径20cmの弾が、前へ10m飛ぶ間に当たる物
Entity.FindSweepHits(vector3{Forward := 1000.0}, Start, collision_sphere{Radius := 20.0})
```

弾を[collision_point](../collision_point/README.md)で調べると、見た目では当たっているのにすり抜けることがあります。見た目の半径と同じ球にすると、ずれが減ります。

## 動きと注意点
- `Radius`を書かないと50cmです（v44.00）。
- 「中に入った人」だけでなく、縁に少し触れた人も結果に入ります。中心が範囲内かで決めたいときは、相手の位置との距離で絞ります。
- 作っても、壁や床にはなりません（[当たり判定の決まり](../../../uefn/02_SceneGraphDesign/MeshCollision.md)）。

## 宣言
```verse
# A collision sphere.
collision_sphere<native><public> := class(collision_element):
    # The radius of the sphere
    var Radius<public>:float = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Radius` | `float` | 半径（cm、デフォルト50）。 |

## 関連
- [範囲の中の人を集めるサンプル](../entity/FindOverlapHits.md)
- [collision_box](../collision_box/README.md)
