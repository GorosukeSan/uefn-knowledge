# text_base.SetTextColor

> 要約: 文字の色を設定する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Sets the color of the displayed text.
SetTextColor<native><public>(InColor:color):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `画面に足さずに Yellow、画面上で Cyan を設定して読む` → `offScreen(Yellow)=(R=0.822626,G=0.903140,B=0.129047) onScreen(Cyan)=(R=0.560379,G=0.910227,B=0.982417)`
