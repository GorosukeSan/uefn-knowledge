# stackable_component.SetMaxStackSize

> 要約: 最大スタック数を設定する（false で無制限）。ClampStackSize := true なら今の数を新しい上限に丸める。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Sets the maximum stack size for this component. If NewMaxStackSize is false, stack size is unlimited. If ClampStackSize is true, StackSize will be clamped to NewMaxStackSize.
SetMaxStackSize<final><native><public>(NewMaxStackSize:?int, ?ClampStackSize:logic = external {})<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `数 8 で Max=5（丸めなし）→ Max=3（丸めあり）` → `noClamp=8 clamp=3 max=3`

## 仕様
- 数 8 で `Max=5`（丸めなし）にすると `StackSize` は 8 のまま、`Max=3`（丸めあり）にすると 3 になる（UEFN 実機の記録: `noClamp=8 clamp=3 max=3`）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 上限を 3 に下げ、超えている分も丸める
Limit(S:stackable_component)<transacts>:void =
    S.SetMaxStackSize(option{3}, ?ClampStackSize := true)

# 無制限にする（リテラル false だけを渡すと V3509 になるので 2 引数目を付ける）
Unlimit(S:stackable_component)<transacts>:void =
    S.SetMaxStackSize(false, ?ClampStackSize := false)
```
