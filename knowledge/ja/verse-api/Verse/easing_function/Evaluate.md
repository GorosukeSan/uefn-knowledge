# easing_function.Evaluate

> 要約: イージング関数の値（入力 0〜1 → 出力）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 宣言
```verse
Evaluate<native><public>(Input:float):float
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `5 種類のイージングを 0.25 で評価（と linear を 1.5 で）` → `linear(0.25)=0.250000 ease(0.25)=0.408511 in(0.25)=0.093465 out(0.25)=0.378138 inout(0.25)=0.129162 linear(1.5)=1.000000`

## 例
```verse
using { /Verse.org/SceneGraph/KeyframedMovement }

# 3 点だけ評価して配列にする
Sample(E:easing_function):[]float =
    array{E.Evaluate(0.0), E.Evaluate(0.5), E.Evaluate(1.0)}
```
