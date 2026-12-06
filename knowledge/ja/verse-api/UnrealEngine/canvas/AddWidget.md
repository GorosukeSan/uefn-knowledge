# canvas.AddWidget

> 要約: canvas に canvas_slot で widget を足す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Adds a new child slot to the canvas.
AddWidget<native><public>(Slot:canvas_slot):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `同じ text_block を 2 回 AddWidget、Slots の数、画面上で親を確認、画面上で追加` → `slotsField=0 parentIsCanvas=same sameWidgetTwice=no error`
- 片側だけ確認（v44.00 実機）: `別の作り方: canvas を Slots で初期化した後に AddWidget して、Slots の数と親（GetParentWidget）を比べる` → `initialized with 1 slot: Slots length=1 parentOfInitial=none | after AddWidget: Slots length=1 parentOfNew=same` — 2方向目: 最初は同じ text_block を 2 回 AddWidget しても Slots の数は 0 のままで、親は GetParentWidget で canvas と分かった

## 注意点
- AddWidget の後も Slots のフィールドは 0 のままで、親の確認は GetParentWidget で行う。
