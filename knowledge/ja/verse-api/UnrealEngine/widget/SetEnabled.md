# widget.SetEnabled

> 要約: 操作を受け付けるかどうかを設定する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Enables or disables whether the `player` can interact with this `widget`.
SetEnabled<native><public>(InIsEnabled:logic):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `画面上の button_loud で SetEnabled(false) → true` → `onScreen: false->false true->true`
- 確認済み（v44.00 実機、Get の読み返しと、画面の前後）: 画面: 無効にしたボタンが灰色で薄くなった

## 仕様（宣言）
- digest の説明は「プレイヤーがこの widget を操作できるかを切り替える」。`false` にしても見た目の表示状態（`widget_visibility`）は変わらない。見た目と操作は別のメソッド。
- 親を `SetEnabled(false)` にしても子の `IsEnabled` は `true` のまま（実機、overlay・stack_box・canvas の入れ子で同じ）。子も止めたいときは子それぞれに `SetEnabled(false)` を呼ぶ。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Lock(Item:widget):void =
    Item.SetEnabled(false)
```
