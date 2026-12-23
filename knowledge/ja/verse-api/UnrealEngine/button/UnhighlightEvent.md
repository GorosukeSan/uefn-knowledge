# button.UnhighlightEvent

> 要約: マウスなどが button から離れたときのイベント。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
UnhighlightEvent<public>():listenable(widget_message) = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `UnhighlightEvent を購読、InputMode All で足して SetFocus → RemoveWidget` → `unhighlightsAfterRemove=0`

## 仕様（宣言）
- 実機: 足して `SetFocus`、その後 `RemoveWidget` したが、`UnhighlightEvent` は 1 回も届かなかった。画面から外しただけでは「強調が外れた」にならない。
- 強調の見た目を変える側は、表示が消えたとき待ちを終える（`race` で閉じた通知と並べる）。外すときに `UnhighlightEvent` が来なかった（実機）ので、元の見た目へ戻す処理は `UnhighlightEvent` だけに頼らず、外すときにも書く。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Watch(Item:button):cancelable =
    Item.UnhighlightEvent().Subscribe(OnUnhighlight)

OnUnhighlight(Message:widget_message):void =
    Print("unhighlighted")
```
