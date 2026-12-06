# Scene Graph Navigation の経路探索（FindPath。v44.00 では experimental）

> 要約: v44.00 で入った `/Verse.org/Navigation` の `(entity).FindPath` の宣言と使い方の注意。経路（線分の列）を同じフレームで返すだけで entity は動かさない。世界が変わると経路が古くなる（`StaleEvent` / `IsStale`）。v44.00 では `@experimental` で公開する島では使えない。
> 対象: UEFN v44.00 ／ 確かさ: 公式ドキュメント（v44.00 の digest の宣言とリリースノート。実行時の挙動は確かめていない）

## 問題 / 背景
- NPC 以外（自前で動かす entity）を障害物を避けて動かすには、経路を自分で作るしかなかった。
- v44.00 で、ナビゲーションのデータから経路を求める `FindPath` が入った（`@available{MinUploadedAtFNVersion := 4400}`、`@experimental`）。`/Verse.org/Navigation` は v43.12 までは UEFN に無かった。

## 解決策

### 1. 宣言（digest（v44.00））
| 宣言 | 内容 |
|---|---|
| `(Instigator:entity).FindPath<public>(StartPosition:vector3, DestinationPosition:vector3)<transacts>:result(navigation_path, navigation_path_error)` | 位置はワールド座標（cm、`/Verse.org/SpatialMath`）。経路か、見つからない理由を返す |
| `navigation_path` | `CanReachDestination:logic`（false なら目的地にいちばん近い届く点までの部分経路）、`Segments:[]navigation_path_segment`（始点から順に、前の終点が次の始点。始点と終点が同じなら 1 本）、`StaleEvent:listenable(tuple())`、`IsStale()<decides>` |
| `navigation_path_segment` | `Start` / `End:navigation_point`（`Position:vector3`） |
| `navigation_path_error`（`<castable>`、abstract） | 派生が理由ごと: `navigation_path_invalid_instigator_error`（Instigator がいない・シーン外）、`navigation_path_start_non_navigable_error`、`navigation_path_destination_non_navigable_error` |

### 2. 使い方の注意
- `FindPath` は経路を返すだけで、entity は動かさない（リリースノート（v44.00））。動かすのは自分の移動処理（`SetGlobalTransform`、keyframed movement など）。
- 経路は呼ぶたびに新しいインスタンスで、中身は変わらない。途中に壁が建つなど世界が変わると `StaleEvent` が 1 回だけ発火する。発火した後に Await / Subscribe を始めても何も届かないので、移動ループでは `IsStale[]` を見て、古くなったら `FindPath` し直す。
- 地上の経路だけ（リリースノート（v44.00））。飛ぶ物・泳ぐ物には使えない。
- `CanReachDestination` が false でも経路は返るので、届いたかどうかを必ず見る。
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Navigation }

path_follower_component<public> := class<final_super>(component):
    @editable
    GoalEntity:?entity = false

    # 自前の移動処理（ここでは待つだけの代わり）
    MoveTo(Mover:entity, Position:vector3)<suspends>:void =
        Sleep(0.1)

    # 経路を求めて線分の終点を順にたどる。古くなったら false を返し、呼び出し側で求め直す
    FollowPath(Mover:entity, Goal:vector3)<suspends>:logic =
        Result := Mover.FindPath(Mover.GetGlobalTransform().Translation, Goal)
        if (Path := Result.GetSuccess[]):
            for (Segment : Path.Segments):
                if (Path.IsStale[]) then return false
                MoveTo(Mover, Segment.End.Position)
            return Path.CanReachDestination
        false

    # 呼ぶ側: 届くまで求め直しを繰り返す
    OnSimulate<override>()<suspends>:void =
        if (Target := GoalEntity?):
            loop:
                Reached := FollowPath(Entity, Target.GetGlobalTransform().Translation)
                if (Reached?):
                    break
                Sleep(0.5)
```
（型チェック済み・v44.00）
- `mesh_component.CanAffectNavigation` を false にしたメッシュはナビゲーションに効かない（[SceneGraphApiConstraints](SceneGraphApiConstraints.md) の 11）。経路がメッシュを素通りするときはこの値を疑う（`FindPath` にも効くかは v44.00 では確かめていない。未検証）。

## アンチパターン
- 公開する島で `FindPath` を前提に移動を組む（v44.00 では experimental）。
- 一度求めた経路を、世界が変わっても使い続ける（`IsStale` を見ない）。
- `StaleEvent` の Await を、経路を求めてしばらく後から始める（先に発火していると届かない）。

## 関連
- [SceneGraphApiConstraints](SceneGraphApiConstraints.md)
- [ConcurrencyGuards](ConcurrencyGuards.md)
