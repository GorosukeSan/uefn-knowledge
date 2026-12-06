# entity.GetParent

> 要約: 親 entity を返す。親がない（シーンに入っていない・根）なら失敗する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Returns the parent entity of this entity.
# * The parent entity controls the lifetime of its child entities and components. When an entity
# is removed from the scene, all its child entities and components will be removed as well.
# * Method fails if there is currently no parent entity.
GetParent<native><final><public>()<decides><reads>:entity
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AddEntities で足した子の GetParent[]` → `parent`
- 片側だけ確認（v44.00 実機）: `シミュレーション entity の GetParent[]` → `fail`
- 片側だけ確認（v44.00 実機）: `どこにも追加していない entity の GetParent[]` → `fail`
- 片側だけ確認（v44.00 実機）: `親 P > 子 K > 孫 G で、GetEntities()[0] からの往復と、孫から GetParent[] を 1〜3 回たどった先で確かめる` → `viaList=t twoUp=t threeUpIsSim=t` — 2方向目: AddEntities で足した子の GetParent[] が親
