# modifier.Evaluate

> 要約: 値を受け取り、変えた値を返す（modifier を実装するクラスが定義する）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
Evaluate<native_callable><public>(InValue:t)<reads>:t
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `modifier(int) を実装した足し算・掛け算` → `add1(5)=6 mul2(5)=10`

## 例
```verse
using { /Verse.org/Simulation }

double_modifier := class(modifier(float)):
    # 入力を 2 倍にして返す
    Evaluate<override>(InValue:float)<reads>:float = InValue * 2.0

Apply(M:modifier(float), Value:float)<reads>:float =
    M.Evaluate(Value)
```
