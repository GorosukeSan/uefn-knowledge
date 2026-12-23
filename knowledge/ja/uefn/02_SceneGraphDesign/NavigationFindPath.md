# Scene Graph Navigation の経路探索（FindPath。v44.00 では experimental）

> 要約: 自分で動かすentityに障害物を避けて歩かせたいときに使える`FindPath`と、経路が古くなる点などの注意を紹介します。v44.00では`@experimental`なので、公開する島では使えません。
> 対象: UEFN v44.00 ／ 確かさ: 公式ドキュメント（v44.00 の digest の宣言とリリースノート。実行時の挙動は確かめていない）

## FindPathでできること

NPC以外の、自前で動かすentityに障害物を避けさせたい場合は、経路を自分で作るしかありませんでした。今は、ナビゲーションのデータから経路を求める`(entity).FindPath`が使えます。

`FindPath`は`/Verse.org/Navigation`にあり、`@available{MinUploadedAtFNVersion := 4400}`と`@experimental`が付いています。このモジュールは、v43.12まではUEFNにありませんでした。

## 使い方

### 1. 宣言（digest（v44.00））

| 宣言 | 内容 |
|---|---|
| `(Instigator:entity).FindPath<public>(StartPosition:vector3, DestinationPosition:vector3)<transacts>:result(navigation_path, navigation_path_error)` | 位置はワールド座標（cm、`/Verse.org/SpatialMath`）。経路か、見つからない理由を返します |
| `navigation_path` | `CanReachDestination:logic`（falseなら目的地にいちばん近い届く点までの部分経路）、`Segments:[]navigation_path_segment`（始点から順に、前の終点が次の始点。始点と終点が同じなら1本）、`StaleEvent:listenable(tuple())`、`IsStale()<decides>` |
| `navigation_path_segment` | `Start` / `End:navigation_point`（`Position:vector3`） |
| `navigation_path_error`（`<castable>`、abstract） | 派生が理由ごと: `navigation_path_invalid_instigator_error`（Instigatorがいない・シーン外）、`navigation_path_start_non_navigable_error`、`navigation_path_destination_non_navigable_error` |

### 2. 使い方の注意

`FindPath`は経路を返すだけで、entityは動かしません。動かすのは、`SetGlobalTransform`やkeyframed movementのような自分の移動処理です。

経路は、呼ぶたびに新しいインスタンスが返ります。中身は後から変わりません。途中に壁が建つなどして世界が変わると、`StaleEvent`が1回だけ発火します。

発火した後からAwaitやSubscribeを始めても、何も届きません。そのため、移動ループの中で`IsStale[]`を見て、古くなっていたら`FindPath`し直すのがオススメです。

対応しているのは地上の経路だけなので、飛ぶ物や泳ぐ物には使えません。

また、`CanReachDestination`がfalseでも経路は返ってきます。目的地まで届くのかは、必ず確認してください。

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

経路を求めて、線分の終点を順番にたどっていくコードです。途中で経路が古くなったらfalseを返すので、呼び出し側のloopでもう一度求め直します。MoveToは待つだけの仮の中身なので、自分の移動処理に置き換えてください。

ちなみに、`mesh_component.CanAffectNavigation`をfalseにしたメッシュは、ナビゲーションに効きません（[SceneGraphApiConstraints](SceneGraphApiConstraints.md)の11）。経路がメッシュを素通りする場合は、この値を疑ってみてください。`FindPath`にも効くかは、v44.00ではまだ確かめていません。

## やりがちな失敗

公開する島で、`FindPath`を前提に移動を組んでしまわないようにしましょう。v44.00ではexperimentalです。

一度求めた経路を、`IsStale`を見ずに使い続けるのも避けたい所です。`StaleEvent`のAwaitを、経路を求めてしばらく後から始めるのも同じで、先に発火していると届きません。

## 確認したこと
- 宣言と注意点は、公式ドキュメント（v44.00のdigestの宣言とリリースノート）が元です。実行時の挙動は確かめていません。
- コードは型チェック済みです（v44.00）。
- 未検証: `CanAffectNavigation`が`FindPath`にも効くかどうか。

## 関連
- [SceneGraphApiConstraints](SceneGraphApiConstraints.md)
- [ConcurrencyGuards](ConcurrencyGuards.md)
