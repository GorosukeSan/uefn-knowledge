# widget.GetRootWidget

> 要約: いちばん上の widget を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Returns the `widget` that added this `widget` to the `player_ui`. The root `widget` will return itself.
# Fails if this `widget` is not in the `player_ui`.
GetRootWidget<native><public>()<transacts><decides>:widget
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `canvas > overlay > text の text と canvas の GetRootWidget（画面に足す前と後）` → `offScreen: text->none canvas->none | onScreen: text->same canvas->same canvasParent=none`
- 片側だけ確認（v44.00 実機）: `別の widget と往復: 単独の text_block と stack_box の子で、画面に足す前・足した後・RemoveWidget で外した後の GetRootWidget` → `off screen: lone text->none stack_box child->none stack_box->none | on screen: lone text->same stack_box child->same stack_box->same | after RemoveWidget: lone text->none stack_box child->none`
- 片側だけ確認（v44.00 実機）: `別の作る順: 先に canvas を画面に足してから子を AddWidget したときと、子を RemoveWidget した後の GetRootWidget と GetParentWidget` → `child added after canvas is on screen: root=same parent=same | child removed again: root=none parent=none`

## 仕様（宣言）
- 実機の記録: 画面に足す前は子も根も none、足した後は根の canvas が返る。子を `RemoveWidget` で外すと再び none。
- 根の widget 自身に呼ぶと自分自身が返る（digest。実機では canvas で `canvas->same` を確認）。
- 先に canvas を画面に足してから子を `AddWidget` した場合も、子の根は canvas になる（実機）。足す順番には依存しない。
- `GetParentWidget` が 1 段上なのに対し、`GetRootWidget` は何段入れ子でも一気に根まで戻る（実機: canvas > overlay > text の text から canvas）。

## 注意点
- 画面に足す前は、どの widget でも失敗する（text も canvas も none）。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

RootOf(Item:widget)<transacts>:?widget =
    if (Root := Item.GetRootWidget[]):
        option{Root}
    else:
        false
```
