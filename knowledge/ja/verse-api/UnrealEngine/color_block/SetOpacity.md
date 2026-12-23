# color_block.SetOpacity

> 要約: 色ブロックの不透明度（0〜1）を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Sets the widgets's opacity.
SetOpacity<native><public>(InOpacity:type {_X:float where 0.000000 <= _X, _X <= 1.000000}):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `color_block の SetOpacity(0.25) / SetDesiredSize → Get` → `opacity=0.250000 size=(X=10.000000,Y=20.000000)`
- 確認済み（v44.00 実機、Get の読み返しと、画面の前後）: 画面: 0.4 で背景が透けた

## 仕様（宣言）
- 実機: `SetOpacity(0.25)` の後の `GetOpacity` は 0.25。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Fade(Block:color_block):void =
    # 0.0〜1.0 の範囲
    Block.SetOpacity(0.5)
```
