# entity.FindPath

> 要約: Instigator（移動する entity）の視点で、StartPosition から DestinationPosition までの経路を探す。結果は navigation_path か、見つからない理由。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
@export_metadata {Category := "NavigationRequirements"; Key := "Default"; Value := ""}
# Finds a path for `Instigator` from `StartPosition` to `DestinationPosition`, both world positions in centimeters. Returns the path, or why no path was found.
(Instigator:entity).FindPath<public>(StartPosition:(/Verse.org/SpatialMath:)vector3, DestinationPosition:(/Verse.org/SpatialMath:)vector3)<transacts>:result(navigation_path, navigation_path_error) = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない
- 拡張関数: `entity` の値に対して `X.FindPath(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレイヤーの entity を Instigator に、足元から前へ 400cm` → `error=start_non_navigable`
- 片側だけ確認（v44.00 実機）: `Instigator がキャラクターでない entity（作っただけ）` → `error=start_non_navigable`
- 片側だけ確認（v44.00 実機）: `行き先が 50m 上の空中 / 出発が 50m 上の空中` → `air_dest:error=start_non_navigable air_start:error=start_non_navigable`
- 片側だけ確認（v44.00 実機）: `出発と行き先が同じ点 / 1km 先（床の外）` → `same:ok segs=1 reach=true stale=f [(L=-3.283064,U=102.849461,F=-245.795120)->(L=-3.283064,U=102.849461,F=-245.795120)] far:error=start_non_navigable`

## 仕様
- 出発と行き先が同じ点なら、線分は 1 つ（UEFN 実機の記録: `same:ok segs=1 reach=true stale=f`）。
- ナビメッシュの無いレベルでは、プレイヤーの entity を Instigator にしても `start_non_navigable`。作っただけの entity を渡しても `invalid_instigator` ではなく `start_non_navigable`。
- 空中の点（50m 上）は出発でも行き先でも `start_non_navigable`。1km 先（床の外）も同じ。行き先側の `destination_non_navigable` は、実機では出ていない。

## 注意点
- ナビメッシュの無いレベルでは、プレイヤーの entity を Instigator にしても `start_non_navigable` になった。出発と行き先が同じ点のときだけ成功した（segments=1）。キャラクターでない entity を Instigator にしても `invalid_instigator` ではなく `start_non_navigable` が返った（片側だけ確認（v44.00 実機））。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Simulation }

# 経路の終点位置の並びを返す（失敗したら空）
EndPoints(Mover:entity, From:vector3, To:vector3):[]vector3 =
    Result := Mover.FindPath(From, To)
    if (Path := Result.GetSuccess[]):
        for (S : Path.Segments):
            S.End.Position
    else:
        array{}
```
