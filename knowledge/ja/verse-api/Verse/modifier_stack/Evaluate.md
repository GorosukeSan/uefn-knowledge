# modifier_stack.Evaluate

> 要約: 入力をスタックの modifier に順に通した値を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Returns a t which is the input evaluated against each modifier in the stack, executed in stack order.
Evaluate<override>(InValue:t)<reads>:t = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `空のスタック、×2 → +1 → +1 で 3 を評価` → `empty(3)=3 mul2_add1_add1(3)=8`
- 片側だけ確認（v44.00 実機）: `modifier_stack を別の stack に modifier として入れる` → `nested (3+1)*10=40`

## 例
```verse
using { /Verse.org/Simulation }

add_one_modifier := class(modifier(float)):
    Evaluate<override>(InValue:float)<reads>:float = InValue + 1.0

Compute(Stack:modifier_stack(float))<transacts>:float =
    Stack.AddModifier(add_one_modifier{})
    # スタックの modifier を順に通した値
    Stack.Evaluate(10.0)
```
