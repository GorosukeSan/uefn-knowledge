# navigation_path

> 要約: The path one `FindPath` call found. Its segments never change; each call returns a new instance.
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Navigation`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# The path one `FindPath` call found. Its segments never change; each call returns a new instance.
navigation_path<public> := class<epic_internal>:
    @experimental
    @available {MinUploadedAtFNVersion := 4400}
    # `true` when the path ends at `DestinationPosition`; `false` when it ends at the reachable point closest to it.
    CanReachDestination<public>:logic

    @experimental
    @available {MinUploadedAtFNVersion := 4400}
    # The path's segments, from `StartPosition` to `DestinationPosition`, or to the closest reachable point when the path is partial; each starts where the previous one ends. One segment when both are the same point.
    Segments<public>:[]navigation_path_segment

    @experimental
    @available {MinUploadedAtFNVersion := 4400}
    # Fires once, with no value, when the world along this path changes, for example when a wall is built across it. An `Await` or `Subscribe` that starts after it fired receives nothing; use `IsStale`.
    StaleEvent<public>:listenable(tuple()) = external {}

    @available {MinUploadedAtFNVersion := 4400}
    @experimental
    # Succeeds if the world along this path changed after the path was found, so the path may be out of date and a new `FindPath` call may return a different one. This is when `StaleEvent` fires. Fails if nothing along the path has changed yet.
    IsStale<public>()<transacts><decides>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CanReachDestination` | `CanReachDestination<public>:logic` | `true` when the path ends at `DestinationPosition`; `false` when it ends at the reachable point closest to it. |
| `Segments` | `Segments<public>:[]navigation_path_segment` | The path's segments, from `StartPosition` to `DestinationPosition`, or to the closest reachable point when the path is partial; each starts where the previous o |
| `StaleEvent` | `StaleEvent<public>:listenable(tuple()) = external {}` | Fires once, with no value, when the world along this path changes, for example when a wall is built across it. An `Await` or `Subscribe` that starts after it fi |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [IsStale](IsStale.md) | Succeeds if the world along this path changed after the path was found, so the path may be out of date and a new `FindPa |

## 実機での挙動
（未検証）

## 仕様
- UEFN 実機の記録: 出発と行き先が同じ点のとき、`segs=1 reach=true stale=f` で、線分の始点と終点は同じ座標だった。
- ナビメッシュの無いレベルでは、`FindPath` は成功しなかった（UEFN 実機の記録: `start_non_navigable`）ので、`CanReachDestination` が false の経路を実機で見た記録は無い。

## 例
```verse
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

# 経路の長さ（線分の数）。見つからなければ -1
Count(Mover:entity, From:vector3, To:vector3):int =
    Result := Mover.FindPath(From, To)
    if (Path := Result.GetSuccess[]):
        Path.Segments.Length
    else:
        -1
```
