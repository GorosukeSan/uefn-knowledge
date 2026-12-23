# entity.GetPresentableToPlayers

> 要約: 表示を許すプレイヤーの一覧を返す。false は全員。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
# Get the players that this entity is currently be presented to. False = presentable to everyone, array = presentable to no one.
(Entity:entity).GetPresentableToPlayers<native><public>()<transacts>:?[]player
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `entity` の値に対して `X.GetPresentableToPlayers(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `何もしていない entity の GetPresentableToPlayers()` → `false(all)`
- 片側だけ確認（v44.00 実機）: `GetParent を根までたどった entity と GetSimulationEntity・GetSession・GetPresentableToPlayers の読み` → `rootIsSim=1 inScene=1 detachedSim=0 detachedInScene=0 presentable none>0>none`

## 仕様
- 戻り値は `?[]player`。`false` は全員に表示、配列が入っていればそのプレイヤーだけ（空配列 = 誰にも表示しない）。digest の説明。
- SetPresentableToPlayers の直後に読むと同じ配列が返る（UEFN 実機の記録: `option{array{}}` を設定して読み返すと長さ 0 の配列）。
- 親に設定しても子の値は変わらない（子には component が無いので `false` が返る。UEFN 実機の記録）。親の設定が子の表示に効くかは、`GetPresentableToPlayers` では読めない。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Simulation }

# 特定のプレイヤーに制限されているか
IsRestricted(E:entity):logic =
    if (List := E.GetPresentableToPlayers()?):
        true
    else:
        false
```
