# button.HighlightEvent

> 要約: マウスなどが button に乗ったときのイベント。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
HighlightEvent<public>():listenable(widget_message) = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `HighlightEvent を購読、InputMode All で足して SetFocus、0.2 秒待つ` → `highlightsAfterSetFocus=0`

## 仕様（宣言）
- 名前から、マウスが乗る・パッドのフォーカスが来るなどの「強調された」ときに通知されると考えられる。v43.00 実機では、素の `button` はマウスやフォーカスで見た目が変わらないので、この通知を待って枠色などを自分で変える。
- 実機: `InputMode All` で足して `player_ui.SetFocus` しただけでは、`HighlightEvent` は 1 回も届かなかった（0.2 秒待った範囲）。プログラムからの `SetFocus` は、この通知のきっかけにならない。
- `widget_message.Player` で強調したプレイヤーが分かる。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Watch(Item:button):cancelable =
    Item.HighlightEvent().Subscribe(OnHighlight)

OnHighlight(Message:widget_message):void =
    Print("highlighted")
```
