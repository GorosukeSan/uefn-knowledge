# mesh_component.Disable

> 要約: メッシュを無効にする（IsEnabled が false になる）。Visible・Collidable・Queryable の値はそのまま true だったので、描画や当たりが消えるかは見た目・当たりでまだ確かめていない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Disables rendering of this mesh.
Disable<native><override>():void
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `cube 型と mesh_component 型の 2 つの型で同じ component を引き、cube 側で Disable → mesh_component 側の IsEnabled を読む` → `disabledViaCube mesh=off afterMeshEnable cube=on` — 2方向目: Disable すると isEnabled=off
- 片側だけ確認（v44.00 実機）: `cube を Disable → IsEnabled と Visible・Collidable・Queryable` → `isEnabled=off visible=true collidable=true queryable=true`

## 仕様
- `Visible` / `Collidable` / `Queryable` の値は変えない。再び `Enable` したときに元の値で戻る（UEFN 実機の記録）。
- 続けて 2 回呼んでも、2 回目は何もしない（UEFN 実機の記録: `disabledTwice=off`）。

## 例
```verse
using { /Verse.org/SceneGraph }

Remove(M:mesh_component):void =
    M.Disable()
```
