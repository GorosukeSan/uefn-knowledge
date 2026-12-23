# overlay.AddWidget

> 要約: overlay（重ねる入れ物）に overlay_slot で widget を足す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Add a new child slot to the overlay. Slots are added at the end.
AddWidget<native><public>(Slot:overlay_slot):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `overlay に color_block と text_block を AddWidget して親と Slots の数` → `parentA=same parentB=same slotsField=0`
- 片側だけ確認（v44.00 実機）: `別の作り方: overlay を Slots で初期化した後に AddWidget して、Slots の数と親を比べる` → `initialized with 1 slot: Slots length=1 parentOfInitial=none | after AddWidget: Slots length=1 parentOfNew=same` — 2方向目: 最初は color_block と text_block を AddWidget しても Slots の数は 0 のままで、親は GetParentWidget で overlay と分かった

## 仕様（宣言）
- 実機: 足した widget の親は overlay になる。`Slots` は 0 のまま（初期化で入れた分は 1 のまま）。

## 注意点
- AddWidget の後も Slots のフィールドは 0 のままで、親の確認は GetParentWidget で行う。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Stack(Root:overlay, Item:widget):void =
    Root.AddWidget(overlay_slot{Widget := Item, HorizontalAlignment := horizontal_alignment.Center})
```
