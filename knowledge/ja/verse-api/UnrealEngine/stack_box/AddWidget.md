# stack_box.AddWidget

> 要約: stack_box（縦 / 横に並べる入れ物）に stack_box_slot で widget を足す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Add a new child slot to the stack box. Slots are added at the end.
AddWidget<native><public>(Slot:stack_box_slot):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `縦の stack_box に 2 つ AddWidget（片方は Distribution 1.0）して画面に足す` → `parentA=same parentB=same slotsField=0`
- 片側だけ確認（v44.00 実機）: `別の作り方: 横向きの stack_box を Slots で初期化した後に AddWidget して、Slots の数と親を比べる` → `initialized with 1 slot: Slots length=1 parentOfInitial=none | after AddWidget: Slots length=1 parentOfNew=same` — 2方向目: 最初は縦の stack_box に 2 つ AddWidget して画面に足しても Slots の数は 0 のままで、親は stack_box と分かった
- 確認済み（v44.00 実機、Get の読み返しと、画面の前後）: 画面: 3 つ目が下に並んだ

## 注意点
- AddWidget の後も Slots のフィールドは 0 のままで、親の確認は GetParentWidget で行う。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Append(Box:stack_box, Item:widget):void =
    Box.AddWidget(stack_box_slot{Widget := Item, Distribution := option{1.0}})
```
