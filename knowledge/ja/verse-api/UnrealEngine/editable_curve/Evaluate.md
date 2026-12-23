# editable_curve.Evaluate

> 要約: 時刻 Time での曲線の値を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/Curves`

## 宣言
```verse
# Evaluates this float curve at the specified time and returns the result as a float
Evaluate<native><public>(Time:float):float
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定の editable_curve{} を 0 / 0.5 / 1 / -1 で Evaluate` → `default: t0=0.000000 t0.5=0.000000 t1=0.000000 t-1=0.000000`

## 注意点
- 既定の editable_curve は、どの時刻（-1 を含む）でも 0 を返す。

## 例
```verse
using { /UnrealEngine.com/Temporary/Curves }

Sample(Curve:editable_curve, Time:float):float =
    # 時刻に対するカーブの値
    Curve.Evaluate(Time)
```
