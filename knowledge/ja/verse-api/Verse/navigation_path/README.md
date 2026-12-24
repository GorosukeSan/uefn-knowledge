# navigation_path

> 要約: `FindPath`が見つけた経路です。通る順に並んだ線分と、目的地まで届くかどうかが入っています。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Navigation`

## 使いどころ
自分で動かす`entity`を、障害物を避けながら歩かせたいときに受け取ります。作る方法は[FindPath](../entity/FindPath.md)だけで、返ってきた`result`から`GetSuccess[]`で取り出します。NPCを歩かせるだけなら、経路を自分で持たなくても[npc_actions_component](../../Fortnite/npc_actions_component/README.md)の`NavigateTo`で足ります。

## 使い方
目的地までの道のりを測り、途中の世界が変わったらすぐに測り直す例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Navigation }

# 動く entity に付ける
route_length_component<public> := class<final_super>(component):
    @editable
    GoalEntity:?entity = false

    OnSimulate<override>()<suspends>:void =
        if (Goal := GoalEntity?):
            loop:
                Start := Entity.GetGlobalTransform().Translation
                Result := Entity.FindPath(Start, Goal.GetGlobalTransform().Translation)
                if (Path := Result.GetSuccess[]):
                    ShowRoute(Path)
                    # 世界が変わるか、5 秒たつまで待つ
                    race:
                        Path.StaleEvent.Await()
                        Sleep(5.0)
                else:
                    Sleep(5.0)

    ShowRoute(Path:navigation_path):void =
        var Total:float = 0.0
        for (Segment : Path.Segments):
            set Total += Distance(Segment.Start.Position, Segment.End.Position)
        if (Path.CanReachDestination?):
            Print("目的地まで {Total} cm")
        else:
            Print("途中まで {Total} cm")
```

`Segments`は出発点から順に並んでいて、1つ前の`End`が次の`Start`になります。長さを足せば道のりが、`End.Position`を順番にたどれば通る点が分かります。

`StaleEvent`の`Await`は、経路を受け取った直後に始めています。1回だけ届くイベントなので、届いたあとに待ち始めると、何も来ないままになります。移動の処理をはさんでから確かめる場合は、`IsStale[]`が成功するかどうかで見分けてください。

## 動きと注意点
- `CanReachDestination`が`false`でも、`FindPath`は成功しています。このときの経路は、目的地にいちばん近い、届く点で終わります。最後まで歩けるつもりで動かす前に確かめましょう。
- 出発点と目的地が同じ点なら、始点と終点が同じ線分が1本だけ入ります（v44.00）。
- 経路の中身はあとから変わりません。古くなったら`FindPath`を呼び直し、新しい経路を受け取ります。
- `@experimental`なので、公開する島では使えません。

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

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `CanReachDestination` | `logic` | `true`なら目的地で終わる経路。`false`なら途中で終わる |
| `Segments` | `[]navigation_path_segment` | 通る順に並んだ線分 |
| `StaleEvent` | `listenable(tuple())` | 経路沿いの世界が変わったときに1回だけ届く |

## 関数
| 関数 | 説明 |
| --- | --- |
| `IsStale` | 経路を求めたあとに、経路沿いの世界が変わっていれば成功する |

## 関連
- [navigation_path_error](../navigation_path_error/README.md)
- [Scene Graph Navigation の経路探索](../../../uefn/02_SceneGraphDesign/NavigationFindPath.md)
