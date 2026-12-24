# navigation_path_segment

> 要約: 経路を作る線分の1本です。`Start`から`End`まで、まっすぐ進む区間を表します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Navigation`

## 使い方
[navigation_path](../navigation_path/README.md)の`Segments`から受け取ります。歩かせるだけなら`End.Position`へ順番に移動すれば足ります。`Start`も使うのは、区間の長さや向きを出すときです。たとえば曲がり角の手前で速度を落とすなら、次の区間と向きを比べます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }

# 区間の向き。長さが 0 の区間では失敗する
DirectionOf(Segment:navigation_path_segment)<transacts><decides>:vector3 =
    Delta := Segment.End.Position - Segment.Start.Position
    Delta.Length() > 0.0
    Delta.MakeUnitVector()

# 次の区間へ移るときに、60 度より大きく曲がるなら成功する
TurnsSharply(Current:navigation_path_segment, Next:navigation_path_segment)<transacts><decides>:void =
    DotProduct(DirectionOf[Current], DirectionOf[Next]) < 0.5
```

## 動きと注意点
出発点と目的地が同じ経路では、`Start`と`End`が同じ座標になりました（v44.00）。向きを計算すると長さ0で割ることになるので、失敗を受けられる形にしておきます。

`@experimental`なので、公開する島では使えません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# One segment of a path, from `Start` to `End`.
navigation_path_segment<public> := class<unique><castable><epic_internal>:
    @experimental
    @available {MinUploadedAtFNVersion := 4400}
    # Where this segment starts.
    Start<public>:navigation_point

    @experimental
    @available {MinUploadedAtFNVersion := 4400}
    # Where this segment ends.
    End<public>:navigation_point
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Start` | `navigation_point` | 区間の始点 |
| `End` | `navigation_point` | 区間の終点。次の区間の`Start`と同じ場所 |

## 関連
- [navigation_path](../navigation_path/README.md)
