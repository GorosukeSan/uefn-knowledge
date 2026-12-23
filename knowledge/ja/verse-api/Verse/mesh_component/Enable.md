# mesh_component.Enable

> 要約: メッシュを有効にする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Enables rendering of this mesh.
Enable<native><override>():void
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Enable を有効なまま 2 回 → Disable を 2 回 → Enable を 2 回と重ねて、各段の IsEnabled を読む` → `enabledTwice=on disabledTwice=off enabledTwiceAgain=on` — 2方向目: Disable → Enable で on に戻る
- 片側だけ確認（v44.00 実機）: `cube を Disable → Enable → IsEnabled と Visible・Collidable・Queryable` → `isEnabled=on visible=true collidable=true queryable=true`
- 片側だけ確認（v44.00 実機）: `Visible を false にしてから Enable（Visible が戻るか）` → `visibleFalse→Enable isEnabled=on visible=false`

## 仕様
- `Visible` / `Collidable` / `Queryable` には触れない。`Visible = false` のまま `Enable` しても `Visible` は false のまま（UEFN 実機の記録）。

## 例
```verse
using { /Verse.org/SceneGraph }

Restore(M:mesh_component):void =
    M.Enable()
```
