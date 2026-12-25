# entity.SetPresentableToPlayers

> 要約: `entity`を見せる相手を、指定したプレイヤーだけに絞ります。1人だけに見せる目印や、中にいる人にだけ見せる演出に使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

`false`は全員、プレイヤーの入った配列はその人たちだけ、空の配列はだれにも見せない、という意味です。`false`を「見せない」と読み違えやすいので気をつけます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 1 人だけに見える目印を出す
private_marker_component<public> := class<final_super>(component):
    # 出した目印を返す。消すときは呼んだ側が RemoveFromParent する
    ShowTo<public>(Viewer:player):entity =
        Marker := entity{}
        Marker.AddComponents(array{sphere_light_component{Entity := Marker}})
        # シーンに入れる前に、見せる相手を決める
        Marker.SetPresentableToPlayers(option{array{Viewer}})
        Entity.AddEntities(array{Marker})
        Marker
```

シーンに入れてから絞ると、その間は全員に見える状態になります。`AddEntities`より先に相手を決めておきます。

## 動きと注意点
渡すのは、その時点の一覧です。人の出入りで見せる相手が変わるなら、入退場のたびに一覧を作り直して渡します。

親に設定しても、子の`GetPresentableToPlayers()`は`false`のままでした（v44.00）。読み返した値だけでは、親の設定が子の見え方に効いているかは分かりません。

見せる相手を絞っても、当たり判定は残ります。v44.10では、だれにも見せない設定の床に人が乗れました。すり抜けさせたいなら、[mesh_component](../mesh_component/README.md)の`Queryable`も切ります。

`<transacts>`が付いていないので、`if`の条件の中からは呼べません。相手を選ぶ判定を先に済ませて、結果を渡します。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Assign the players that this entity will be presented to. False = presentable to everyone, array = presentable to no one.
(Entity:entity).SetPresentableToPlayers<native><public>(Players:?[]player):void
```
