# widget.GetParentWidget

> 要約: 親の widget を返す。親がなければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Returns the `widget`'s parent `widget`.
# Fails if no parent exists, such as if this `widget` is not in the `player_ui` or is itself the root `widget`.
GetParentWidget<native><public>()<transacts><decides>:widget
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `canvas に入れる前 / 入れた後 / 外した後の GetParentWidget` → `alone=none inCanvas=same afterRemove=none`

## 仕様（宣言）
- 戻り値は `widget`（直接の親）。画面に足していない widget や、根の widget は失敗する（digest。実機: canvas に入れる前は none）。
- 親になるのは `canvas` / `overlay` / `stack_box` / `button` の中身を持つ入れ物。`AddWidget` で入れた時点で親が決まり、`RemoveWidget` で外すと再び失敗する（実機: 外した後は none）。
- `button.SetWidget` で差し替えた新しい中身は親が `button` になり、元の中身の親は none（実機）。スロット型（`button_slot` など）は struct で、親の候補にはならない。
- `player_ui` に直接足した widget は「根」なので `GetParentWidget` は失敗する（実機: parent=none）。
- `Slots` フィールドは `AddWidget` の後も 0 のままなので、「この widget が入れ物に入っているか」を調べるには `GetParentWidget` のほうが確実（実機）。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

HasParent(Item:widget)<transacts>:logic =
    if (Parent := Item.GetParentWidget[]):
        true
    else:
        false
```
