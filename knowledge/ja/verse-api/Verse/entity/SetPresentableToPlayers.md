# entity.SetPresentableToPlayers

> 要約: 表示を許すプレイヤーを設定する。false で全員、option{array{}} で誰にも見せない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Assign the players that this entity will be presented to. False = presentable to everyone, array = presentable to no one.
(Entity:entity).SetPresentableToPlayers<native><public>(Players:?[]player):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `entity` の値に対して `X.SetPresentableToPlayers(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `option{array{}} を設定して読み返す` → `list(0)`
- 片側だけ確認（v44.00 実機）: `親に option{array{}} を設定 → 子の GetPresentableToPlayers()` → `child false(all)`
- 片側だけ確認（v44.00 実機）: `GetParent を根までたどった entity と GetSimulationEntity・GetSession・GetPresentableToPlayers の読み` → `rootIsSim=1 inScene=1 detachedSim=0 detachedInScene=0 presentable none>0>none`

## 仕様
- 親に設定しても、子の `GetPresentableToPlayers()` は `false` のまま（UEFN 実機の記録）。子に個別の設定は付かない。
- digest の説明: `false` = 全員に表示、`array` = その配列のプレイヤーだけ（空の配列 = 誰にも表示しない）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Simulation }

# 指定したプレイヤーにだけ見せる
ShowOnlyTo(E:entity, P:player):void =
    E.SetPresentableToPlayers(option{array{P}})

# 全員に戻す（false は変数に入れて渡す）
ShowToAll(E:entity):void =
    var All:?[]player = false
    E.SetPresentableToPlayers(All)
```
