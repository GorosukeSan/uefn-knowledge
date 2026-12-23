# entity.IsInScene

> 要約: entity がシーンに入っている（シミュレーション entity、またはシーンにある entity の下にある）と成功する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Succeeds if the entity is currently in the scene.
# * Succeeds once the entity is added under the simulation entity or under another entity already in the scene.
# * Fails once the entity, or an entity above it, is removed from the scene with `RemoveFromParent`.
# * Callable from <predicts> code: code that keeps a reference to an entity can check it before it reads the entity.
(InEntity:entity).IsInScene<native><public>()<decides><reads><predicts>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `entity` の値に対して `X.IsInScene(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `作っただけの entity / MakeE で足した entity / 足してから RemoveFromParent した entity` → `new=out added=in removed=out`
- 片側だけ確認（v44.00 実機）: `親の下の子。親を RemoveFromParent した前後で子を見る` → `child=out afterParentRemoved=out before=in`
- 片側だけ確認（v44.00 実機）: `外した entity をもう一度 AddEntities（直後と 1 フレーム後）` → `readd=in sameFrame=in`
- 確認済み（v44.00 実機、シーンに入れた / 入れていない entity での成否と、GetSimulationEntity の成否が一致）: `GetParent を根までたどった entity と GetSimulationEntity・GetSession・GetPresentableToPlayers の読み` → `rootIsSim=1 inScene=1 detachedSim=0 detachedInScene=0 presentable none>0>none`

## 仕様
- entity を RemoveFromParent で外すと偽になり、親を外されたときは子孫も偽になる（UEFN 実機の記録）。

## 例
```verse
using { /Verse.org/SceneGraph }

# シーンにいるときだけ処理する
RunIfInScene(E:entity):logic =
    if (E.IsInScene[]):
        true
    else:
        false
```
