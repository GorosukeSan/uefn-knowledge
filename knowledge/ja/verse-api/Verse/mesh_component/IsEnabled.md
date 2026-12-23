# mesh_component.IsEnabled

> 要約: メッシュが有効（描画される）なら成功。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Succeeds if the component is enabled, fails if it's disabled.
IsEnabled<native><override>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `cube の既定 → Disable → Enable（Disable 中の Visible も）` → `default=on afterDisable=off visibleWhileDisabled=true afterEnable=on`
- 片側だけ確認（v44.00 実機）: `Disable したまま entity を RemoveFromParent → AddEntities で入れ直し、IsEnabled が保たれるか見る` → `detachedDisabled=off reattached=off` — 2方向目: 既定 on → Disable で off → Enable で on

## 仕様
- `Disable` → `IsEnabled[]` は失敗、`Enable` → 成功（UEFN 実機の記録: 重ねて呼んでも on / off / on）。
- `Visible = false` でも、`Enabled` が true なら `IsEnabled[]` は成功する（UEFN 実機の記録: `visibleFalse→Enable isEnabled=on visible=false`）。

## 例
```verse
using { /Verse.org/SceneGraph }

Describe(M:mesh_component):string =
    if (M.IsEnabled[]) then "on" else "off"
```
