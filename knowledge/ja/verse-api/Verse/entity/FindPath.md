# entity.FindPath

> 要約: 2点の間を、障害物を避けて歩く経路を探します。NPCではない、自分で動かす`entity`に道を選ばせたいときに使います。返ってくるのは経路だけで、`entity`は動きません。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Navigation }

# 動く entity に付ける。Goal まで歩いて行けるかを先に調べる
path_planner_component<public> := class<final_super>(component):
    # 目的地まで届くときだけ、通る点を順番に返す
    PlanRoute<public>(Goal:vector3)<transacts><decides>:[]vector3 =
        Start := Entity.GetGlobalTransform().Translation
        Result := Entity.FindPath(Start, Goal)
        Path := Result.GetSuccess[]
        Path.CanReachDestination?
        for (Segment : Path.Segments):
            Segment.End.Position
```

見つかったときは`GetSuccess[]`、理由を知りたいときは`GetError[]`で結果を読みます。経路の`Segments`は始点から順に並んだ線分なので、`End.Position`を順番にたどれば目的地へ向かいます。

`CanReachDestination?`を条件に入れているのは、目的地に届かない場合でも、近くまでの経路が返ることがあるためです。

## 動きと注意点
ナビメッシュが無いレベルでは探せません。v44.00で試すと、プレイヤーの足元から400cm先でも`navigation_path_start_non_navigable_error`になりました。床があるのにこのエラーが返るなら、まずナビメッシュを疑います。

エラーの名前だけで、出発点が悪いとは決められません。同じレベルでは、行き先が50m上の空中でも、キャラクターではない`entity`を`Instigator`にしても、すべてこのエラーでした。

経路は探した時点のものです。途中に壁ができても中身は変わらないので、`IsStale[]`を見て探し直します。

`@experimental`が付いているので、公開する島では使えません。経路をたどって動かす書き方は[Scene Graph Navigationの経路探索](../../../uefn/02_SceneGraphDesign/NavigationFindPath.md)にあります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
@export_metadata {Category := "NavigationRequirements"; Key := "Default"; Value := ""}
# Finds a path for `Instigator` from `StartPosition` to `DestinationPosition`, both world positions in centimeters. Returns the path, or why no path was found.
(Instigator:entity).FindPath<public>(StartPosition:(/Verse.org/SpatialMath:)vector3, DestinationPosition:(/Verse.org/SpatialMath:)vector3)<transacts>:result(navigation_path, navigation_path_error) = external {}
```
