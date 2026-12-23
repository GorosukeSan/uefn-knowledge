# collision_point

> 要約: 点の体積。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# A collision point.
collision_point<native><public> := class<concrete>(collision_element):
```

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `B の中と外に collision_point を置いて FindOverlapHits` → `inside=hits=10 hitOther=true withSourceComponent=0 outside=hits=0 hitOther=false withSourceComponent=0`

## 仕様
- UEFN 実機の記録: 点を B の中に置くと 10 件、外に置くと 0 件。体積が無くても「点が相手の中にあるか」を調べられる。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 位置 P に重なっているものの数
CountAt(E:entity, P:vector3):int =
    var N:int = 0
    for (Hit : E.FindOverlapHits(transform{Translation := P}, collision_point{})):
        set N += 1
    N
```
