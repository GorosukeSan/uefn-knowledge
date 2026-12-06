# mesh_component.Disable

> 要約: メッシュを無効にする（IsEnabled が false になる）。Visible・Collidable・Queryable の値はそのまま true だったので、描画や当たりが消えるかは見た目・当たりでまだ確かめていない。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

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
