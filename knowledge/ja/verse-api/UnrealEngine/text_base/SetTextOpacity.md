# text_base.SetTextOpacity

> 要約: 文字の不透明度を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Sets the opacity of the displayed text.
SetTextOpacity<native><public>(InOpacity:type {_X:float where 0.000000 <= _X, _X <= 1.000000}):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `画面に足さずに 0、画面上で 0.75 を設定して読む` → `offScreen(0)=0.000000 onScreen(0.75)=0.750000`
- 確認済み（v44.00 実機、Get の読み返しと、画面の前後）: 画面: 0.25 で薄くなった

## 仕様（宣言）
- 実機: 画面に足さずに `0`、画面上で `0.75` を設定して、読み戻せた。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Dim(Text:text_base):void =
    Text.SetTextOpacity(0.6)
```
