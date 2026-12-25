# collision_point

> 要約: 当たり判定を調べるときに渡す、大きさの無い点です。動かして調べれば、レイキャストの代わりになります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
視線が通っているか、真下の床はどこか、といった「線で調べたい」場面で、[FindSweepHits](../entity/FindSweepHits.md)に渡します。大きさを決めるフィールドは無く、`collision_point{}`と書くだけです。

## 使い方
見張りから相手までの間に、さえぎる物があるかを調べる例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# さえぎる物が無ければ成功する
CanSee<public>(Guard:entity, Target:entity)<transacts><decides>:void =
    Eye := Guard.GetGlobalTransform().Translation
    ToTarget := Target.GetGlobalTransform().Translation - Eye
    Obstacles := for:
        Hit : Guard.FindSweepHits(ToTarget, transform{Translation := Eye}, collision_point{})
        Other := Hit.TargetMeshHandle.GetEntity[]
        Other <> Guard
        Other <> Target
    do:
        Other
    Obstacles.Length = 0
```

## 動きと注意点
- 渡す移動量は行き先の座標ではなく、始点からの差です。
- 相手がキャラクターの場合、手に持ったアイテムは別の`entity`として当たるので、このままではさえぎる物に数えられます。除き方は[レイキャストを飛ばす](../../../uefn/02_SceneGraphDesign/Raycast.md)にあります。
- `FindOverlapHits`に渡すと、その1点が何かの中にあるかを調べられます。v44.00では、箱の中に置いた点では見つかり、外の点では0件でした。
- 細すぎて困ることもあります。隙間を抜けて「見えている」と出てしまうなら、小さな[collision_sphere](../collision_sphere/README.md)に替えます。

## 宣言
```verse
# A collision point.
collision_point<native><public> := class<concrete>(collision_element):
```

## 関連
- [レイキャストを飛ばす](../../../uefn/02_SceneGraphDesign/Raycast.md)
- [敵の視界を作る](../../../uefn/02_SceneGraphDesign/CustomNpcPerception.md)
